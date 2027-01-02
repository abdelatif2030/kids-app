import '../design/app_bar.dart';
import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../journey/ui/kit.dart';
import '../l10n/app_locale.dart';
import '../media/audio.dart';

/// Confetti that bursts once over [child], for the "finished" moment. It catches no touches, is not read out, and with
/// reduced motion the child is shown with no confetti at all.
class Cheer extends StatelessWidget {
  final Widget child;
  const Cheer({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    if (reducedMotion(context)) return child;
    return Stack(children: [
      child,
      Positioned.fill(
        child: IgnorePointer(
          child: TweenAnimationBuilder<double>(
            key: const ValueKey('cheer_confetti'),
            tween: Tween(begin: 0, end: 1),
            duration: const Duration(milliseconds: 2200),
            builder: (_, t, _) => t >= 1 ? const SizedBox() : CustomPaint(painter: _Confetti(t)),
          ),
        ),
      ),
    ]);
  }
}

class _Confetti extends CustomPainter {
  final double t;
  _Confetti(this.t);

  static const _colors = [Color(0xFFFF5E8A), Color(0xFFFFC83D), Color(0xFF3BC47A), Color(0xFF2E9BEA), Color(0xFF9B6BF2), Color(0xFFFF8A4C)];

  @override
  void paint(Canvas canvas, Size size) {
    final r = math.Random(7);
    final fade = t < 0.7 ? 1.0 : (1 - t) / 0.3;
    for (var i = 0; i < 70; i++) {
      final x = r.nextDouble() * size.width + math.sin(t * 6 + i) * 14;
      final y = -40 - r.nextDouble() * size.height * 0.5 + t * size.height * (1.1 + r.nextDouble() * 0.6);
      canvas
        ..save()
        ..translate(x, y)
        ..rotate(t * 8 + i);
      final p = Paint()..color = _colors[i % _colors.length].withValues(alpha: fade.clamp(0, 1));
      if (i.isEven) {
        canvas.drawRRect(RRect.fromRectAndRadius(const Rect.fromLTWH(-6, -4, 12, 8), const Radius.circular(2)), p);
      } else {
        canvas.drawCircle(Offset.zero, 5, p);
      }
      canvas.restore();
    }
  }

  @override
  bool shouldRepaint(_Confetti old) => old.t != t;
}

/// The shared "I finished!" page of the studio: confetti, what the child made in a golden frame, a kind word and big
/// buttons. No score and no time reward.
class StudioFinished extends StatefulWidget {
  final Widget picture;
  final double aspect;
  final String title;
  final List<Widget> actions;
  const StudioFinished({super.key, required this.picture, required this.title, required this.actions, this.aspect = 1});

  @override
  State<StudioFinished> createState() => _StudioFinishedState();
}

class _StudioFinishedState extends State<StudioFinished> {
  static int _turn = 0;
  static const _praise = [('أحسنت', 'Well done'), ('برافو عليك', 'Great job'), ('ممتاز', 'Excellent')];

  @override
  void initState() {
    super.initState();
    final (ar, en) = _praise[_turn++ % _praise.length];
    final arabic = AppLocale.instance.isArabic;
    unawaited(AppAudio.say(arabic ? ar : en, lang: arabic ? 'ar' : 'en'));
  }

  @override
  Widget build(BuildContext context) => Cheer(
        child: LayoutBuilder(
          builder: (context, box) => Center(
            child: SingleChildScrollView(
              key: const ValueKey('studio_finished'),
              padding: const EdgeInsets.all(16),
              child: Column(mainAxisSize: MainAxisSize.min, children: [
                ConstrainedBox(
                  constraints: BoxConstraints(maxWidth: 420, maxHeight: box.maxHeight * 0.55),
                  child: AspectRatio(
                    aspectRatio: widget.aspect,
                    child: Container(
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(22),
                        border: Border.all(color: RC.star, width: 10),
                        boxShadow: const [BoxShadow(color: Color(0x55000000), blurRadius: 10, offset: Offset(0, 5))],
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: widget.picture,
                    ),
                  ),
                ),
                const SizedBox(height: 14),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 8),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(30)),
                  child: Text(widget.title, textAlign: TextAlign.center, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900, color: RC.ink)),
                ),
                const SizedBox(height: 14),
                Wrap(spacing: 12, runSpacing: 10, alignment: WrapAlignment.center, children: widget.actions),
              ]),
            ),
          ),
        ),
      );
}

/// A big friendly button used on the studio's pages.
class StudioButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final VoidCallback? onPressed;
  const StudioButton({super.key, required this.icon, required this.label, required this.onPressed, this.color = const Color(0xFF6D3FD1)});

  @override
  Widget build(BuildContext context) => FilledButton.icon(
        style: FilledButton.styleFrom(
          backgroundColor: color,
          foregroundColor: Colors.white,
          disabledBackgroundColor: Colors.white70,
          minimumSize: const Size(120, 56),
          padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
          side: const BorderSide(color: Colors.white, width: 2),
        ),
        onPressed: onPressed,
        icon: Icon(icon, size: 26),
        label: Text(label, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
      );
}

/// A title chip readable over the studio picture.
RAppBar studioBar(String title, {List<Widget> actions = const []}) => RAppBar(
      backgroundColor: Colors.white.withValues(alpha: 0.88),
      surfaceTintColor: Colors.transparent,
      foregroundColor: RC.ink,
      centerTitle: true,
      title: Text(title, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
      actions: actions,
    );
