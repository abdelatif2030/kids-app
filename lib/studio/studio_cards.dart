import 'package:flutter/material.dart';

import '../design/focusable_tap.dart';
import '../design/motion.dart';
import '../design/picture_stage.dart';
import '../l10n/strings.dart';

/// The studio on an upright screen. The owner's picture is very wide, so held upright it would be a thin band. Here the
/// same picture is cut into pieces (nothing is redrawn or changed): the sign with the two children on top, then one large
/// card for each island.
class StudioCards extends StatelessWidget {
  /// The studio picture and its size in pixels.
  final String asset;

  /// (id, the art: a part of the studio picture in its own pixels, or null, Arabic name, English name, colour, open)
  final List<StudioCardData> cards;
  final VoidCallback onBack;
  const StudioCards({super.key, required this.asset, required this.cards, required this.onBack});

  static const _signSrc = Rect.fromLTWH(180, 8, 1290, 337);

  @override
  Widget build(BuildContext context) {
    final ar = Directionality.of(context) == TextDirection.rtl;
    return StudioBackdrop(
      child: LayoutBuilder(builder: (context, box) {
        const gap = 10.0;
        final cols = box.maxWidth >= 700 ? 4 : 2;
        final rows = (cards.length / cols).ceil();
        final signW = (box.maxWidth - gap * 2).clamp(0.0, 760.0);
        final signH = signW * _signSrc.height / _signSrc.width;
        const top = 64.0;
        final cellH = ((box.maxHeight - top - signH - gap * (rows + 2)) / rows).clamp(124.0, 250.0);
        final cellW = (box.maxWidth - gap * (cols + 1)) / cols;
        return SingleChildScrollView(
          key: const ValueKey('studio_cards'),
          child: Column(children: [
            SizedBox(
              height: top,
              child: Align(
                alignment: AlignmentDirectional.centerStart,
                child: Padding(
                  padding: const EdgeInsetsDirectional.only(start: gap),
                  child: FocusableTap(
                    key: const ValueKey('studio_back'),
                    onTap: onBack,
                    radius: 30,
                    semanticLabel: tr2('رجوع', 'Back'),
                    child: Container(
                      width: 56,
                      height: 56,
                      decoration: BoxDecoration(color: const Color(0xFF6D3FD1), shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 3)),
                      child: const Icon(Icons.arrow_back_rounded, textDirection: TextDirection.ltr, color: Colors.white, size: 32),
                    ),
                  ),
                ),
              ),
            ),
            SizedBox(
              key: const ValueKey('studio_sign'),
              width: signW,
              height: signH,
              child: Stack(children: [
                Positioned.fill(child: ClipRRect(borderRadius: BorderRadius.circular(18), child: PictureCrop(asset: asset, src: _signSrc))),
                // the painted title is Arabic: other languages get a real name over it
                if (!ar)
                  Positioned(
                    left: signW * 0.34,
                    right: signW * 0.34,
                    top: signH * 0.44,
                    height: signH * 0.34,
                    child: _NamePill(tr2('استوديو الإبداع', 'Creative studio')),
                  ),
              ]),
            ),
            const SizedBox(height: gap),
            Padding(
              padding: const EdgeInsets.fromLTRB(gap, 0, gap, gap),
              child: Wrap(
                spacing: gap,
                runSpacing: gap,
                alignment: WrapAlignment.center,
                children: [
                  for (var i = 0; i < cards.length; i++)
                    SizedBox(
                      width: cellW.floorToDouble(),
                      height: cellH.floorToDouble(),
                      child: Appear(index: i, child: _Card(asset: asset, data: cards[i])),
                    ),
                ],
              ),
            ),
          ]),
        );
      }),
    );
  }
}

class StudioCardData {
  final Key key;
  final String label;
  final Color color;

  /// A part of the studio picture, or [picture] when the card uses another file.
  final Rect? src;
  final String? picture;
  final VoidCallback onTap;
  const StudioCardData({required this.key, required this.label, required this.color, required this.onTap, this.src, this.picture});
}

class _Card extends StatelessWidget {
  final String asset;
  final StudioCardData data;
  const _Card({required this.asset, required this.data});

  @override
  Widget build(BuildContext context) {
    return FocusableTap(
      key: data.key,
      onTap: data.onTap,
      radius: 26,
      semanticLabel: data.label,
      child: ExcludeSemantics(
        child: Container(
          padding: const EdgeInsets.all(6),
          decoration: BoxDecoration(
            color: data.color,
            borderRadius: BorderRadius.circular(26),
            border: Border.all(color: Colors.white, width: 3),
            boxShadow: const [BoxShadow(color: Color(0x55000000), blurRadius: 6, offset: Offset(0, 4))],
          ),
          child: Column(children: [
            Expanded(
              child: ClipRRect(
                borderRadius: BorderRadius.circular(18),
                child: SizedBox.expand(
                  child: data.src != null
                      ? PictureCrop(asset: asset, src: data.src!)
                      : Image.asset(data.picture!, fit: BoxFit.cover, alignment: const Alignment(0, -0.2), errorBuilder: (_, _, _) => const Icon(Icons.palette_rounded, size: 56, color: Colors.white)),
                ),
              ),
            ),
            const SizedBox(height: 5),
            SizedBox(height: 34, width: double.infinity, child: _NamePill(data.label)),
          ]),
        ),
      ),
    );
  }
}

class _NamePill extends StatelessWidget {
  final String text;
  const _NamePill(this.text);

  @override
  Widget build(BuildContext context) => Container(
        alignment: Alignment.center,
        padding: const EdgeInsets.symmetric(horizontal: 8),
        decoration: BoxDecoration(
          gradient: const LinearGradient(colors: [Color(0xFF8A52E8), Color(0xFF5B2BB8)]),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Colors.white, width: 1.5),
        ),
        child: FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(text, maxLines: 1, style: const TextStyle(fontFamily: 'Tajawal', fontSize: 19, fontWeight: FontWeight.w900, color: Colors.white)),
        ),
      );
}

/// Shows only [src] (in the file's own pixels) of the studio picture, filling its box like BoxFit.cover.
class PictureCrop extends StatelessWidget {
  final String asset;
  final Rect src;
  static const fileSize = Size(1672, 941);
  const PictureCrop({super.key, required this.asset, required this.src});

  @override
  Widget build(BuildContext context) => FittedBox(
        fit: BoxFit.cover,
        clipBehavior: Clip.hardEdge,
        child: SizedBox(
          width: src.width,
          height: src.height,
          child: ClipRect(
            child: Stack(children: [
              Positioned(
                left: -src.left,
                top: -src.top,
                width: fileSize.width,
                height: fileSize.height,
                child: ExcludeSemantics(child: Image.asset(asset, fit: BoxFit.fill, filterQuality: FilterQuality.medium, errorBuilder: (_, _, _) => const SizedBox())),
              ),
            ]),
          ),
        ),
      );
}
