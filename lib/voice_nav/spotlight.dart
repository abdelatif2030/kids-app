import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';

import '../display_prefs.dart';
import '../l10n/strings.dart';

/// A soft spotlight on one button: a dark veil with a rounded hole around the target and a calm pulsing ring.
///
/// It NEVER blocks touch. The veil is only painted; pointer events go straight through to the button and to everything else
/// (a translucent `Listener` only notices that a finger went down). It goes away when: the child touches anywhere, presses the big X,
/// about 8 seconds pass, the target button disappears (the screen changed), or the target is pressed (a touch is a touch).
/// Reduced motion (the app's own switch or the system's) stops the pulse.
class SpotlightOverlay extends StatefulWidget {
  final String keyName;
  final Rect? Function() rectOf;
  final VoidCallback onDismiss;
  const SpotlightOverlay({super.key, required this.keyName, required this.rectOf, required this.onDismiss});

  static const lifetime = Duration(seconds: 8);
  static OverlayEntry? _current;

  /// Shows the spotlight (replacing one that is already showing).
  static void show(OverlayState overlay, {required String keyName, required Rect? Function() rectOf}) {
    hide();
    late final OverlayEntry entry;
    entry = OverlayEntry(builder: (_) => SpotlightOverlay(keyName: keyName, rectOf: rectOf, onDismiss: () {
      if (_current == entry) hide();
    }));
    _current = entry;
    overlay.insert(entry);
  }

  static void hide() {
    _current?.remove();
    _current = null;
  }

  @override
  State<SpotlightOverlay> createState() => _SpotlightOverlayState();
}

class _SpotlightOverlayState extends State<SpotlightOverlay> with TickerProviderStateMixin {
  late final AnimationController _pulse = AnimationController(vsync: this, duration: const Duration(milliseconds: 1400));
  late final Ticker _watch;
  Timer? _timeout;
  Rect? _rect;
  bool _animate = true;

  @override
  void initState() {
    super.initState();
    _rect = widget.rectOf();
    _timeout = Timer(SpotlightOverlay.lifetime, widget.onDismiss);
    // follows the button every frame; the button is gone when the screen changed
    _watch = createTicker((_) {
      final r = widget.rectOf();
      if (r == null) {
        widget.onDismiss();
      } else if (r != _rect) {
        setState(() => _rect = r);
      }
    })..start();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _animate = !(MediaQuery.maybeOf(context)?.disableAnimations ?? false) && !DisplayPrefs.instance.reduceMotion;
    if (_animate) {
      if (!_pulse.isAnimating) _pulse.repeat(reverse: true);
    } else {
      _pulse.stop();
      _pulse.value = 0.5;
    }
  }

  @override
  void dispose() {
    _timeout?.cancel();
    _watch.dispose();
    _pulse.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final rect = _rect;
    if (rect == null) return const SizedBox.shrink();
    final label = tr2('اضغط هنا', 'Tap here');
    return Listener(
      behavior: HitTestBehavior.translucent,
      onPointerDown: (_) => widget.onDismiss(),
      child: Semantics(
        container: true,
        label: label,
        child: Stack(
          children: [
            Positioned.fill(
              child: IgnorePointer(
                child: AnimatedBuilder(
                  animation: _pulse,
                  builder: (_, _) => CustomPaint(painter: _HolePainter(rect.inflate(10), _pulse.value)),
                ),
              ),
            ),
            PositionedDirectional(
              top: 12,
              end: 12,
              child: SafeArea(
                child: Semantics(
                  button: true,
                  label: tr2('إغلاق', 'Close'),
                  child: GestureDetector(
                    key: const ValueKey('spotlight_close'),
                    onTap: widget.onDismiss,
                    child: Container(
                      width: 64,
                      height: 64,
                      decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle, boxShadow: [BoxShadow(blurRadius: 8, color: Colors.black38)]),
                      child: const Icon(Icons.close_rounded, size: 40, color: Color(0xFF3A2A7A)),
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _HolePainter extends CustomPainter {
  final Rect hole;
  final double t; // 0..1 pulse
  _HolePainter(this.hole, this.t);

  @override
  void paint(Canvas canvas, Size size) {
    final radius = Radius.circular(hole.shortestSide.clamp(24, 80) * 0.5);
    final rr = RRect.fromRectAndRadius(hole, radius);
    final veil = Path.combine(PathOperation.difference, Path()..addRect(Offset.zero & size), Path()..addRRect(rr));
    canvas.drawPath(veil, Paint()..color = const Color(0x8C101030));
    final grow = 4 + 10 * t;
    final ring = RRect.fromRectAndRadius(hole.inflate(grow), radius + Radius.circular(grow));
    canvas.drawRRect(ring, Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 6
      ..color = Color.lerp(const Color(0xFFFFE066), Colors.white, t)!);
  }

  @override
  bool shouldRepaint(_HolePainter old) => old.hole != hole || old.t != t;
}
