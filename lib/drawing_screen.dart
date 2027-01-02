import 'package:flutter/material.dart';
import 'design/focusable_tap.dart';
import 'design/picture_stage.dart';
import 'content_flags.dart';

import 'journey/models.dart' show ChildProfile;
import 'journey/ui/kit.dart' show motion;
import 'main.dart' show VideoListScreen;
import 'rest_screen.dart';
import 'session_manager.dart';
import 'studio/autosave.dart';
import 'studio/cheer.dart';
import 'studio/creations.dart';
import 'studio/drawing_model.dart';
import 'ui.dart';
import 'l10n/strings.dart';
import 'design/app_bar.dart';

/// رسم حر: ألوان، 3 أحجام، ممحاة، تراجع. الرسمة مش بتتحفظ ولا بتتبعت لأي مكان.
/// النجمة بتظهر لما الطفل يدوس "خلصت" بعد ما يرسم حاجة.
class DrawingScreen extends StatefulWidget {
  /// When a child is given, the drawing is saved automatically to the private
  /// family gallery on this device (and can be reopened from there).
  final ChildProfile? child;
  final Creation? initial;
  const DrawingScreen({super.key, this.child, this.initial});

  @override
  State<DrawingScreen> createState() => _DrawingScreenState();
}

class _DrawingScreenState extends State<DrawingScreen> {
  static const _palette = [
    Color(0xFFE53935),
    Color(0xFFFF5FA2),
    Color(0xFFFB8C00),
    Color(0xFFFDD835),
    Color(0xFF8BD346),
    Color(0xFF43A047),
    Color(0xFF39C5F0),
    Color(0xFF1E88E5),
    Color(0xFF8E24AA),
    Color(0xFF6D4C41),
    Color(0xFFF2B48C),
    Color(0xFF212121),
  ];
  static const _sizes = [6.0, 14.0, 28.0];

  late final DrawingModel _model;
  Size _canvas = Size.zero;
  CreationAutosaver? _autosave;
  Color _color = _palette[0];
  double _size = _sizes[1];
  bool _eraser = false;
  bool _finished = false;

  Color get _pen => _eraser ? Colors.white : _color;

  @override
  void initState() {
    super.initState();
    final child = widget.child;
    if (child != null) {
      _autosave = CreationAutosaver(child, CreationKind.drawing, initial: widget.initial)
        ..onChanged = () {
          if (mounted) setState(() {});
        };
    }
    _model = widget.initial != null ? DrawingModel.fromData(widget.initial!.data) : DrawingModel();
  }

  @override
  void dispose() {
    _autosave?.dispose();
    super.dispose();
  }

  Map<String, dynamic> _snapshot() => _model.toData();

  void _changed() => _autosave?.changed(_snapshot);

  void _down(DragDownDetails d) => setState(() =>
      _model.begin(d.localPosition, _canvas, _pen.toARGB32(), _eraser ? _size * 1.6 : _size));

  void _update(DragUpdateDetails d) => setState(() => _model.extend(d.localPosition, _canvas));

  void _up() {
    if (_model.end()) {
      setState(() {});
      _changed();
    }
  }

  Future<void> _confirmClear() async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (c) => AlertDialog(
        title: Text(tr2('مسح الرسمة كلها؟', 'Clear the whole drawing?')),
        content: Text(tr2('يمكنك التراجع بعدها مرة واحدة.', 'You can undo this once.')),
        actions: [
          TextButton(onPressed: () => Navigator.pop(c, false), child: Text(tr2('لا', 'No'))),
          FilledButton(onPressed: () => Navigator.pop(c, true), child: Text(tr2('نعم، امسح', 'Yes, clear'))),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    setState(_model.clear);
    _changed();
  }

  void _pickTemplate() async {
    final id = await showModalBottomSheet<String>(
      context: context,
      isScrollControlled: true,
      builder: (c) => SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Wrap(
            alignment: WrapAlignment.center,
            spacing: 12,
            runSpacing: 12,
            children: [
              for (final id in ['', ...kTemplates.keys])
                FocusableTap(
                  key: ValueKey('template_${id.isEmpty ? 'none' : id}'),
                  radius: 20,
                  semanticLabel: id.isEmpty ? tr2('بدون شكل', 'No outline') : id,
                  onTap: () => Navigator.pop(c, id),
                  child: Container(
                    width: 92,
                    height: 92,
                    padding: const EdgeInsets.all(6),
                    decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20), border: Border.all(color: const Color(0xFF9B83F2), width: 3)),
                    child: id.isEmpty
                        ? const Icon(Icons.block_rounded, size: 48, color: Colors.black38)
                        : CustomPaint(painter: TemplatePainter(id), child: const SizedBox.expand()),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
    if (id == null || !mounted) return;
    setState(() => _model.setTemplate(id.isEmpty ? null : id));
    _changed();
  }

  Future<void> _again() async {
    if (await restIfTimeUp(context)) return;
    if (!mounted) return;
    setState(() {
      _model.clear();
      _finished = false;
    });
  }

  Widget _swatch(Color c, double d) {
    final selected = !_eraser && _color == c;
    return Semantics(
      button: true,
      selected: selected,
      label: '${tr2('لون', 'Colour')} ${_palette.indexOf(c) + 1}',
      child: GestureDetector(
        key: ValueKey('swatch_${_palette.indexOf(c)}'),
        onTap: () => setState(() {
          _color = c;
          _eraser = false;
        }),
        child: AnimatedScale(
          scale: selected ? 1.12 : 0.94,
          duration: motion(context, 160),
          child: Container(
            width: d,
            height: d,
            decoration: BoxDecoration(
              color: c,
              shape: BoxShape.circle,
              border: Border.all(color: selected ? Colors.white : Colors.black12, width: selected ? 4 : 2),
              boxShadow: [BoxShadow(color: selected ? const Color(0xAA000000) : const Color(0x33000000), blurRadius: selected ? 7 : 3, offset: const Offset(0, 2))],
            ),
            child: selected ? Icon(Icons.brush_rounded, color: Colors.white, size: d * 0.5, shadows: const [Shadow(color: Colors.black54, blurRadius: 3)]) : null,
          ),
        ),
      ),
    );
  }

  Widget _sizeDot(double s) {
    final selected = _size == s;
    return GestureDetector(
      key: ValueKey('size_${s.round()}'),
      onTap: () => setState(() => _size = s),
      child: Container(
        width: 52,
        height: 52,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: selected ? const Color(0xFFE7DBFF) : Colors.transparent,
          border: Border.all(color: selected ? const Color(0xFF7B58D8) : Colors.transparent, width: 3),
        ),
        child: Container(
          width: s + 6,
          height: s + 6,
          decoration: BoxDecoration(shape: BoxShape.circle, color: _eraser ? Colors.black45 : _color),
        ),
      ),
    );
  }

  /// Colours, brush sizes and tools. [width] is what the panel may use.
  Widget _tools(double width) {
    // six colours to a row, so all twelve are in sight without scrolling
    final d = ((width - 6 * 10) / 6).clamp(36.0, 52.0).toDouble();
    Widget tool(IconData icon, String tip, Color color, VoidCallback? onTap, {bool on = false}) => IconButton(
          iconSize: 30,
          tooltip: tip,
          style: IconButton.styleFrom(
            minimumSize: const Size(52, 52),
            backgroundColor: on ? const Color(0xFFFFC83D) : color.withValues(alpha: 0.16),
            foregroundColor: color,
            disabledForegroundColor: Colors.black26,
          ),
          onPressed: onTap,
          icon: Icon(icon),
        );
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        ConstrainedBox(
          constraints: BoxConstraints(maxWidth: 6 * (d + 10)),
          child: Wrap(spacing: 10, runSpacing: 8, alignment: WrapAlignment.center, children: [for (final c in _palette) _swatch(c, d)]),
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 6,
          runSpacing: 6,
          alignment: WrapAlignment.center,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            for (final s in _sizes) _sizeDot(s),
            tool(Icons.cleaning_services_rounded, loc('ممحاة'), const Color(0xFF8A5A00), () => setState(() => _eraser = !_eraser), on: _eraser),
            tool(Icons.undo_rounded, tr2('تراجع', 'Undo'), const Color(0xFF1565C0), _model.canUndo ? () {
              setState(_model.undo);
              _changed();
            } : null),
            tool(Icons.redo_rounded, tr2('إعادة', 'Redo'), const Color(0xFF1565C0), _model.canRedo ? () {
              setState(_model.redo);
              _changed();
            } : null),
            tool(Icons.category_rounded, tr2('أشكال للتلوين', 'Shapes to color'), const Color(0xFF6D3FD1), _pickTemplate),
            tool(Icons.delete_outline_rounded, loc('مسح الكل'), const Color(0xFFC62828), _model.isEmpty ? null : _confirmClear),
            FilledButton.icon(
              style: FilledButton.styleFrom(backgroundColor: const Color(0xFF2E9E5B), minimumSize: const Size(120, 56)),
              onPressed: _model.isEmpty ? null : () => setState(() => _finished = true),
              icon: const Icon(Icons.check_rounded, size: 28),
              label: Text(loc('خلصت'), style: TextStyle(fontSize: 22)),
            ),
          ],
        ),
      ],
    );
  }

  /// The finished moment: the child's own picture in a golden frame, a star, and a burst of confetti.
  Widget _finishedView() => Cheer(
        child: LayoutBuilder(builder: (context, box) {
          // a phone held sideways is short: the picture goes beside the star so that nothing needs scrolling
          final wide = box.maxWidth > box.maxHeight * 1.4;
          final picture = ConstrainedBox(
            constraints: BoxConstraints(maxWidth: 420, maxHeight: box.maxHeight * (wide ? 0.85 : 0.4)),
            child: AspectRatio(
              aspectRatio: _canvas.isEmpty ? 1 : _canvas.width / _canvas.height,
              child: Container(
                key: const ValueKey('drawing_framed'),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(18),
                  border: Border.all(color: const Color(0xFFFFC83D), width: 10),
                  boxShadow: const [BoxShadow(color: Color(0x55000000), blurRadius: 10, offset: Offset(0, 5))],
                ),
                clipBehavior: Clip.antiAlias,
                child: CustomPaint(painter: _CanvasPainter(_model), child: const SizedBox.expand()),
              ),
            ),
          );
          final actions = Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              StarDone(onAgain: _again),
              const SizedBox(height: 8),
              OutlinedButton.icon(
                key: const ValueKey('drawing_continue'),
                style: OutlinedButton.styleFrom(minimumSize: const Size(160, 56), backgroundColor: Colors.white),
                onPressed: () => setState(() => _finished = false),
                icon: const Icon(Icons.brush_rounded),
                label: Text(tr2('أكمّل رسمتي', 'Keep drawing')),
              ),
            ],
          );
          return Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(12),
              child: wide
                  ? Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Flexible(child: picture),
                        const SizedBox(width: 16),
                        // inside a scroll view the height is unbounded: the limit makes the buttons shrink to fit
                        ConstrainedBox(
                          constraints: BoxConstraints(maxHeight: box.maxHeight - 24),
                          child: FittedBox(fit: BoxFit.scaleDown, child: actions),
                        ),
                      ],
                    )
                  : Column(mainAxisSize: MainAxisSize.min, children: [picture, const SizedBox(height: 12), actions]),
            ),
          );
        }),
      );

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: RAppBar(
        backgroundColor: Colors.transparent,
        title: Text(loc('رسم'), style: TextStyle(fontSize: 26)),
        actions: [
          if (_autosave != null)
            Center(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 8),
                child: Text(_autosave!.tooLarge ? loc('الرسمة كبيرة جداً للحفظ') : (_autosave!.saved ? loc('تم الحفظ ✓') : '')),
              ),
            ),
          if (YoutubeContent.enabled)
          IconButton(
            iconSize: 32,
            tooltip: loc('تعلّم الرسم'),
            icon: const Icon(Icons.ondemand_video_rounded),
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(
                builder: (_) => VideoListScreen(
                  age: SessionManager.instance.currentAge ?? 6,
                  subject: 'drawing',
                ),
              ),
            ),
          ),
        ],
      ),
      body: StudioBackdrop(
        child: _finished
            ? _finishedView()
            : SafeArea(
                child: LayoutBuilder(builder: (context, box) {
                  final wide = box.maxWidth > box.maxHeight * 1.1;
                  final canvas = Padding(
                    padding: const EdgeInsets.fromLTRB(12, 0, 12, 8),
                    child: Container(
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(24),
                        border: Border.all(color: const Color(0xFF9B83F2), width: 4),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: GestureDetector(
                        behavior: HitTestBehavior.opaque,
                        onPanDown: _down,
                        onPanUpdate: _update,
                        onPanEnd: (_) => _up(),
                        onPanCancel: _up,
                        child: LayoutBuilder(
                          builder: (context, box) {
                            _canvas = Size(box.maxWidth, box.maxHeight);
                            return Semantics(
                              label: tr2('لوحة الرسم', 'Drawing canvas'),
                              image: true,
                              child: CustomPaint(
                                painter: _CanvasPainter(_model),
                                child: const SizedBox.expand(),
                              ),
                            );
                          },
                        ),
                      ),
                    ),
                  );
                  Widget panel(double width, double maxHeight) => Container(
                        margin: const EdgeInsets.fromLTRB(8, 0, 8, 8),
                        constraints: BoxConstraints(maxHeight: maxHeight),
                        decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.94), borderRadius: BorderRadius.circular(24)),
                        child: SingleChildScrollView(padding: const EdgeInsets.all(8), child: _tools(width - 32)),
                      );
                  if (wide) {
                    final side = (box.maxWidth * 0.34).clamp(230.0, 360.0).toDouble();
                    return Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                      Expanded(child: canvas),
                      SizedBox(width: side, child: Center(child: panel(side, box.maxHeight - 8))),
                    ]);
                  }
                  return Column(children: [
                    Expanded(child: canvas),
                    SizedBox(width: double.infinity, child: panel(box.maxWidth, box.maxHeight * 0.55)),
                  ]);
                }),
              ),
      ),
    );
  }
}

class _CanvasPainter extends CustomPainter {
  final DrawingModel model;
  _CanvasPainter(this.model);

  @override
  void paint(Canvas canvas, Size size) {
    final t = model.template;
    if (t != null) TemplatePainter(t).paint(canvas, size);
    final live = model.live;
    NormalizedDrawingPainter([...model.strokes, ?live]).paint(canvas, size);
  }

  @override
  bool shouldRepaint(covariant _CanvasPainter oldDelegate) => true;
}
