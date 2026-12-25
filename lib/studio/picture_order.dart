import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';

import '../design/focusable_tap.dart';
import '../design/motion.dart';
import '../journey/ui/kit.dart';
import '../journey/ui/quiz_view.dart' show ItemResult;
import '../l10n/strings.dart';
import 'art.dart';

/// One thing that happens in order: (owner art name, Arabic name, English name) for each step.
class PictureSteps {
  final List<(String, String, String)> steps;
  const PictureSteps(this.steps);
}

const _wake = ('x_routine_wake_up', 'أصحى', 'Wake up');
const _face = ('x_routine_wash_face', 'أغسل وشي', 'Wash my face');
const _breakfast = ('x_routine_breakfast', 'أفطر', 'Breakfast');
const _sleep = ('x_routine_sleep', 'أنام', 'Sleep');
const _seed = ('z_seed', 'بذرة', 'A seed');
const _plant = ('h_plant', 'نبتة', 'A plant');

/// «ركّب الصور» is told by pictures only: no reading is needed.
const kPictureSteps = <PictureSteps>[
  PictureSteps([_wake, _face, _breakfast]),
  PictureSteps([('x_routine_bath', 'أستحمى', 'Bath'), ('x_routine_teeth', 'أغسل سناني', 'Brush teeth'), _sleep]),
  PictureSteps([_breakfast, ('x_routine_lunch', 'أتغدى', 'Lunch'), ('x_routine_dinner', 'أتعشى', 'Dinner')]),
  PictureSteps([_wake, ('x_routine_school', 'أروح الحضانة', 'Go to school'), _sleep]),
  PictureSteps([_seed, _plant, ('d_flower', 'وردة', 'A flower')]),
  PictureSteps([_seed, _plant, ('tree_apple', 'شجرة تفاح', 'An apple tree')]),
  PictureSteps([('f_eggs', 'بيض', 'Eggs'), ('chick', 'كتكوت', 'A chick'), ('f_hen', 'فرخة', 'A hen')]),
];

/// Tap the pictures in the order things happen. A wrong tap only asks to try another; after two misses the next
/// right picture glows. Three rounds, then [onFinished] with one "sequence" result per round.
class PictureOrderView extends StatefulWidget {
  final void Function(List<ItemResult> results) onFinished;
  final Random? random;
  const PictureOrderView({super.key, required this.onFinished, this.random});

  @override
  State<PictureOrderView> createState() => _PictureOrderViewState();
}

class _PictureOrderViewState extends State<PictureOrderView> {
  late final Random _r = widget.random ?? Random();
  late final List<PictureSteps> _rounds = ([...kPictureSteps]..shuffle(_r)).take(3).toList();
  int _round = 0;
  late List<int> _order;
  final List<int> _placed = [];
  int _wrong = 0;
  String _message = '';
  final List<ItemResult> _results = [];
  Timer? _timer;

  List<(String, String, String)> get _steps => _rounds[_round].steps;

  @override
  void initState() {
    super.initState();
    _shuffle();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _shuffle() {
    final n = _steps.length;
    final straight = [for (var i = 0; i < n; i++) i];
    do {
      _order = [...straight]..shuffle(_r);
    } while (_order.join() == straight.join());
  }

  void _tap(int step) {
    if (_placed.contains(step) || _placed.length == _steps.length) return;
    if (step != _placed.length) {
      setState(() {
        _wrong++;
        _message = loc('جرّب بطاقة أخرى، فكّر ماذا يحدث أولاً 🌈');
      });
      return;
    }
    setState(() {
      _placed.add(step);
      _message = _placed.length == _steps.length ? loc('أحسنت! رتّبتها كلها 🎉') : loc('صحيح! والخطوة التالية؟');
    });
    if (_placed.length == _steps.length) {
      _results.add(ItemResult('sequence', _wrong == 0));
      _timer = Timer(const Duration(milliseconds: 1500), _next);
    }
  }

  void _next() {
    if (_round + 1 >= _rounds.length) {
      widget.onFinished(_results);
      return;
    }
    setState(() {
      _round++;
      _placed.clear();
      _wrong = 0;
      _message = '';
      _shuffle();
    });
  }

  Widget _picture(int step, double size) => Image.asset(studioArt(_steps[step].$1), width: size, height: size, fit: BoxFit.contain, excludeFromSemantics: true, errorBuilder: (_, _, _) => Icon(Icons.image_rounded, size: size * 0.6));

  @override
  Widget build(BuildContext context) {
    final ar = Directionality.of(context) == TextDirection.rtl;
    final hint = _wrong >= 2 ? _placed.length : -1;
    return LayoutBuilder(builder: (context, box) {
      final width = box.maxWidth.clamp(0.0, 640.0);
      // three across with room for their frames, and two rows must fit on a short (sideways) screen
      final size = min((width - 56) / 3 - 14, (box.maxHeight - 150) / 2 - 24).clamp(64.0, 180.0).toDouble();
      Widget frame(Widget child, {Key? key, Color color = Colors.white, Color outline = const Color(0xFF9B83F2)}) => Container(
            key: key,
            width: size + 14,
            height: size + 14,
            alignment: Alignment.center,
            decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(20), border: Border.all(color: outline, width: 4)),
            child: child,
          );
      return Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(12),
          child: Container(
            constraints: const BoxConstraints(maxWidth: 640),
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.9), borderRadius: BorderRadius.circular(28)),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Row(mainAxisSize: MainAxisSize.min, children: [
                for (var i = 0; i < _rounds.length; i++)
                  Padding(padding: const EdgeInsets.all(3), child: Icon(Icons.circle, size: 14, color: i < _round ? RC.good : i == _round ? const Color(0xFF6D3FD1) : Colors.black12)),
              ]),
              Text(tr2('ماذا يحدث أولاً؟', 'What happens first?'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
              const SizedBox(height: 8),
              // the places, filled from the start of the reading direction
              Wrap(spacing: 8, runSpacing: 8, alignment: WrapAlignment.center, children: [
                for (var i = 0; i < _steps.length; i++)
                  frame(
                    key: ValueKey('order_place_$i'),
                    i < _placed.length ? Appear(key: ValueKey('p$_round-$i'), child: _picture(i, size)) : Text('${i + 1}', style: TextStyle(fontSize: size * 0.4, fontWeight: FontWeight.w900, color: const Color(0xFF9B83F2))),
                    color: i < _placed.length ? const Color(0xFFD7F5DF) : const Color(0xFFEFE8FF),
                    outline: i < _placed.length ? RC.good : const Color(0xFF9B83F2),
                  ),
              ]),
              SizedBox(
                height: 48,
                child: Center(
                  child: Semantics(
                    liveRegion: true,
                    child: Text(_message, textAlign: TextAlign.center, maxLines: 2, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: RC.ink)),
                  ),
                ),
              ),
              Wrap(spacing: 8, runSpacing: 8, alignment: WrapAlignment.center, children: [
                for (final step in _order)
                  if (_placed.contains(step))
                    SizedBox(width: size + 14, height: size + 14)
                  else
                    FocusableTap(
                      key: ValueKey('order_card_${_steps[step].$1}'),
                      radius: 20,
                      semanticLabel: ar ? _steps[step].$2 : _steps[step].$3,
                      onTap: () => _tap(step),
                      child: frame(_picture(step, size), color: step == hint ? RC.yellow : Colors.white, outline: step == hint ? RC.star : const Color(0xFF2E9BEA)),
                    ),
              ]),
            ]),
          ),
        ),
      );
    });
  }
}
