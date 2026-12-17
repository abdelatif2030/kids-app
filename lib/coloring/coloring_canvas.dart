import 'dart:ui' as ui;

import 'package:flutter/material.dart';

import '../design/tokens.dart';
import '../l10n/strings.dart';
import 'coloring_controller.dart';

/// Maps a position inside the displayed page ([local], in the page widget's own coordinates, i.e. already
/// un-zoomed by the InteractiveViewer's hit testing) to a pixel of the page image. Null outside the page.
({int x, int y})? pagePixelFromLocal(Offset local, Size shown, int imageWidth, int imageHeight) {
  if (shown.isEmpty) return null;
  if (local.dx < 0 || local.dy < 0 || local.dx >= shown.width || local.dy >= shown.height) return null;
  return (
    x: (local.dx / shown.width * imageWidth).floor().clamp(0, imageWidth - 1),
    y: (local.dy / shown.height * imageHeight).floor().clamp(0, imageHeight - 1),
  );
}

/// The size [aspect] (width / height) takes when fitted inside [box].
Size fitAspect(Size box, double aspect) {
  if (box.isEmpty) return Size.zero;
  var w = box.width, h = w / aspect;
  if (h > box.height) {
    h = box.height;
    w = h * aspect;
  }
  return Size(w, h);
}

/// white paper, then the fills, then the line art ON TOP with multiply: white lets the colour through, black
/// stays black, and the art's own soft edges stay crisp.
class ColoringPainter extends CustomPainter {
  final ui.Image art;
  final ui.Image? fills;
  ColoringPainter(this.art, this.fills);

  @override
  void paint(Canvas canvas, Size size) {
    final dst = Offset.zero & size;
    canvas.drawRect(dst, Paint()..color = Colors.white);
    if (fills != null) {
      canvas.drawImageRect(fills!, Rect.fromLTWH(0, 0, fills!.width.toDouble(), fills!.height.toDouble()), dst, Paint()..filterQuality = FilterQuality.low);
    }
    canvas.drawImageRect(art, Rect.fromLTWH(0, 0, art.width.toDouble(), art.height.toDouble()), dst, Paint()..filterQuality = FilterQuality.medium..blendMode = BlendMode.multiply);
  }

  @override
  bool shouldRepaint(ColoringPainter old) => old.art != art || old.fills != fills;
}

/// The page, zoomable and pannable; a tap fills the region under the finger with [color].
class ColoringCanvas extends StatelessWidget {
  final ColoringPageController controller;
  final Color color;
  final TransformationController transform;
  final VoidCallback? onFilled;
  const ColoringCanvas({super.key, required this.controller, required this.color, required this.transform, this.onFilled});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: controller,
      builder: (context, _) {
        if (controller.error != null) {
          return Center(child: Padding(padding: const EdgeInsets.all(DS.s24), child: Text(tr2('تعذّر فتح الصفحة', 'Could not open the page'), style: DS.heading)));
        }
        final art = controller.art, map = controller.map;
        if (art == null || map == null) return const Center(child: CircularProgressIndicator());
        return LayoutBuilder(builder: (context, box) {
          final shown = fitAspect(Size(box.maxWidth, box.maxHeight), art.width / art.height);
          return InteractiveViewer(
            transformationController: transform,
            minScale: 1,
            maxScale: 6,
            child: SizedBox(
              width: box.maxWidth,
              height: box.maxHeight,
              child: Center(
                child: Semantics(
                  label: tr2('صفحة التلوين: اضغط على مكان لتلوينه', 'Colouring page: tap a place to colour it'),
                  child: GestureDetector(
                    key: const ValueKey('coloring_page'),
                    behavior: HitTestBehavior.opaque,
                    onTapUp: (d) async {
                      final px = pagePixelFromLocal(d.localPosition, shown, art.width, art.height);
                      if (px == null) return;
                      final id = await controller.fillAt(px.x, px.y, 0xFF000000 | (color.toARGB32() & 0xFFFFFF));
                      if (id != null) onFilled?.call();
                    },
                    child: SizedBox(
                      width: shown.width,
                      height: shown.height,
                      child: RepaintBoundary(child: CustomPaint(painter: ColoringPainter(art, controller.fillImage), size: shown)),
                    ),
                  ),
                ),
              ),
            ),
          );
        });
      },
    );
  }
}

/// The colours a child can pick: bright, well apart, with names for screen readers.
const List<(int, String, String)> kColoringSwatches = [
  (0xFFE53935, 'أحمر', 'Red'),
  (0xFFFB8C00, 'برتقالي', 'Orange'),
  (0xFFFDD835, 'أصفر', 'Yellow'),
  (0xFF9CCC65, 'أخضر فاتح', 'Light green'),
  (0xFF2E9E4F, 'أخضر', 'Green'),
  (0xFF26C6DA, 'تركواز', 'Turquoise'),
  (0xFF42A5F5, 'أزرق سماوي', 'Sky blue'),
  (0xFF3949AB, 'أزرق', 'Blue'),
  (0xFF8E24AA, 'بنفسجي', 'Purple'),
  (0xFFF06292, 'وردي', 'Pink'),
  (0xFF8D6E63, 'بني', 'Brown'),
  (0xFFBDBDBD, 'رمادي', 'Grey'),
];

class ColoringPalette extends StatelessWidget {
  final int selected;
  final ValueChanged<int> onSelect;
  final double size;
  const ColoringPalette({super.key, required this.selected, required this.onSelect, this.size = 52});

  @override
  Widget build(BuildContext context) {
    return Wrap(
      alignment: WrapAlignment.center,
      spacing: DS.s8,
      runSpacing: DS.s8,
      children: [
        for (var i = 0; i < kColoringSwatches.length; i++)
          Semantics(
            button: true,
            selected: i == selected,
            label: tr2(kColoringSwatches[i].$2, kColoringSwatches[i].$3),
            child: GestureDetector(
              key: ValueKey('swatch_$i'),
              onTap: () => onSelect(i),
              child: Container(
                width: size,
                height: size,
                decoration: BoxDecoration(
                  color: Color(kColoringSwatches[i].$1),
                  shape: BoxShape.circle,
                  border: Border.all(color: i == selected ? DS.ink : Colors.white, width: i == selected ? 4 : 2),
                  boxShadow: const [BoxShadow(color: Color(0x33000000), blurRadius: 3, offset: Offset(0, 2))],
                ),
                child: i == selected ? const Icon(Icons.check_rounded, color: Colors.white, size: 26, shadows: [Shadow(blurRadius: 3)]) : null,
              ),
            ),
          ),
      ],
    );
  }
}
