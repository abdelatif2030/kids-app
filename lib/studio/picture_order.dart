import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';

import '../design/focusable_tap.dart';
import '../media/audio.dart';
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
const _teeth = ('x_routine_teeth', 'أغسل سناني', 'Brush teeth');
const _bath = ('x_routine_bath', 'أستحمى', 'Bath');
const _breakfast = ('x_routine_breakfast', 'أفطر', 'Breakfast');
const _lunch = ('x_routine_lunch', 'أتغدى', 'Lunch');
const _dinner = ('x_routine_dinner', 'أتعشى', 'Dinner');
const _school = ('x_routine_school', 'أروح الحضانة', 'Go to school');
const _sleep = ('x_routine_sleep', 'أنام', 'Sleep');
const _seed = ('z_seed', 'بذرة', 'A seed');
const _plant = ('h_plant', 'نبتة', 'A plant');
const _tree = ('h_tree', 'شجرة', 'A tree');
const _flower = ('d_flower', 'وردة', 'A flower');
const _appleTree = ('tree_apple', 'شجرة تفاح', 'An apple tree');
const _apple = ('apple', 'تفاحة', 'An apple');
const _eggs = ('f_eggs', 'بيض', 'Eggs');
const _chick = ('chick', 'كتكوت', 'A chick');
const _hen = ('f_hen', 'فرخة', 'A hen');
const _fried = ('y_fried_egg', 'بيض مقلي', 'A fried egg');
const _cloud = ('r_cloud', 'سحابة', 'A cloud');
const _rain = ('ex_rain_1', 'مطر', 'Rain');
const _rainbow = ('r_rainbow', 'قوس قزح', 'A rainbow');
const _bee = ('bee', 'نحلة', 'A bee');
const _hive = ('wa_hive', 'خلية النحل', 'A beehive');
const _honey = ('o_honey', 'عسل', 'Honey');
const _cow = ('cow', 'بقرة', 'A cow');
const _milk = ('o_milk', 'لبن', 'Milk');
const _cheese = ('o_cheese', 'جبنة', 'Cheese');
const _flour = ('wa_flour', 'دقيق', 'Flour');
const _bread = ('o_bread', 'عيش', 'Bread');
const _sandwich = ('y_sandwich_bread', 'ساندويتش', 'A sandwich');
const _snow = ('t_snow', 'تلج', 'Snow');
const _balls = ('w_snowballs', 'كور تلج', 'Snowballs');
const _snowman = ('w_snowman', 'رجل التلج', 'A snowman');

/// «ركّب الصور» is told by pictures only: no reading is needed. Each name is also said aloud when its picture is placed
/// (only where there is a recording of it).
const kPictureSteps = <PictureSteps>[
  // three pictures
  PictureSteps([_wake, _face, _breakfast]),
  PictureSteps([_bath, _teeth, _sleep]),
  PictureSteps([_breakfast, _lunch, _dinner]),
  PictureSteps([_wake, _school, _sleep]),
  PictureSteps([_dinner, _teeth, _sleep]),
  PictureSteps([_wake, _teeth, _school]),
  PictureSteps([_seed, _plant, _flower]),
  PictureSteps([_seed, _plant, _appleTree]),
  PictureSteps([_seed, _plant, _tree]),
  PictureSteps([_eggs, _chick, _hen]),
  PictureSteps([_hen, _eggs, _fried]),
  PictureSteps([_cloud, _rain, _rainbow]),
  PictureSteps([_bee, _hive, _honey]),
  PictureSteps([_cow, _milk, _cheese]),
  PictureSteps([_flour, _bread, _sandwich]),
  PictureSteps([_snow, _balls, _snowman]),
  // four pictures
  PictureSteps([_wake, _face, _breakfast, _school]),
  PictureSteps([_wake, _breakfast, _lunch, _dinner]),
  PictureSteps([_bath, _dinner, _teeth, _sleep]),
  PictureSteps([_school, _lunch, _bath, _sleep]),
  PictureSteps([_seed, _plant, _appleTree, _apple]),
  PictureSteps([_seed, _plant, _tree, _appleTree]),
  PictureSteps([_eggs, _chick, _hen, _fried]),
  PictureSteps([_cloud, _rain, _plant, _flower]),
  PictureSteps([_cow, _milk, _cheese, _sandwich]),
];

/// Tap the pictures in the order things happen. A wrong tap only asks to try another; after two misses the next
/// right picture glows. Three rounds, then [onFinished] with one "sequence" result per round.
class PictureOrderView extends StatefulWidget {
  final void Function(List<ItemResult> results) onFinished;
  final Random? random;

  /// The stories to play, in this order (tests); null picks ones that were not played lately.
  final List<PictureSteps>? rounds;
  const PictureOrderView({super.key, required this.onFinished, this.random, this.rounds});

  @override
  State<PictureOrderView> createState() => _PictureOrderViewState();
}

class _PictureOrderViewState extends State<PictureOrderView> {
  late final Random _r = widget.random ?? Random();
  static final Set<PictureSteps> _seen = {};
  int _length = 3;
  late List<PictureSteps> _rounds = widget.rounds ?? _draw();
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
    AppAudio.stopSaying();
    super.dispose();
  }

  /// Three stories of the chosen length; none comes back before the others had their turn.
  List<PictureSteps> _draw() {
    final all = [for (final p in kPictureSteps) if (p.steps.length == _length) p]..shuffle(_r);
    final fresh = [for (final p in all) if (!_seen.contains(p)) p];
    if (fresh.length < 3) _seen.removeAll(all);
    final picked = [...fresh, for (final p in all) if (!fresh.contains(p)) p].take(3).toList();
    _seen.addAll(picked);
    return picked;
  }

  void _setLength(int n) {
    if (n == _length) return;
    _timer?.cancel();
    setState(() {
      _length = n;
      _rounds = _draw();
      _round = 0;
      _placed.clear();
      _results.clear();
      _wrong = 0;
      _message = '';
      _shuffle();
    });
  }

  void _say(String ar, String en) {
    final arabic = Directionality.of(context) == TextDirection.rtl;
    unawaited(AppAudio.say(arabic ? ar : en, lang: arabic ? 'ar' : 'en'));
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
      _say('جرب تاني', 'Try again');
      return;
    }
    setState(() {
      _placed.add(step);
      _message = _placed.length == _steps.length ? loc('أحسنت! رتّبتها كلها 🎉') : loc('صحيح! والخطوة التالية؟');
    });
    _say(_steps[step].$2, _steps[step].$3);
    if (_placed.length == _steps.length) {
      _results.add(ItemResult('sequence', _wrong == 0));
      _timer = Timer(const Duration(milliseconds: 1200), () {
        _say('برافو عليك', 'Well done');
        _timer = Timer(const Duration(milliseconds: 1500), _next);
      });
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
      final wide = box.maxWidth > box.maxHeight * 1.15;
      final maxWidth = wide ? 900.0 : 640.0;
      final width = box.maxWidth.clamp(0.0, maxWidth);
      final n = _steps.length;
      // three across with room for their frames, and two rows must fit on a short (sideways) screen
      final size = min((width - 40 - (n - 1) * 8) / n - 14, (box.maxHeight - 136) / 2 - 18).clamp(56.0, 180.0).toDouble();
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
            constraints: BoxConstraints(maxWidth: maxWidth),
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.9), borderRadius: BorderRadius.circular(28)),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Wrap(alignment: WrapAlignment.center, crossAxisAlignment: WrapCrossAlignment.center, spacing: 10, children: [
                Row(mainAxisSize: MainAxisSize.min, children: [
                  for (var i = 0; i < _rounds.length; i++)
                    Padding(padding: const EdgeInsets.all(3), child: Icon(Icons.circle, size: 14, color: i < _round ? RC.good : i == _round ? const Color(0xFF6D3FD1) : Colors.black12)),
                ]),
                Text(tr2('ماذا يحدث أولاً؟', 'What happens first?'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
                if (widget.rounds == null)
                  for (final k in const [3, 4])
                    ChoiceChip(
                      key: ValueKey('order_length_$k'),
                      label: Text(tr2('$k صور', '$k pictures'), style: const TextStyle(fontWeight: FontWeight.w800)),
                      selected: _length == k,
                      onSelected: (_) => _setLength(k),
                    ),
              ]),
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
                height: 40,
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
