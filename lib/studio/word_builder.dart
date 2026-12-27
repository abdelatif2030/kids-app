import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';
import '../design/picture_stage.dart';

import '../design/focusable_tap.dart';
import '../journey/models.dart';
import '../journey/ui/kit.dart';
import '../l10n/strings.dart';
import '../library/learning_records.dart';
import '../library/vocab.dart';
import '../media/audio.dart';
import '../media/audio_button.dart';
import '../progress_store.dart';
import '../design/motion.dart';
import 'art.dart';
import 'cheer.dart';
import 'creations.dart';
import 'word_bank.g.dart';

/// Splits a word into the tiles a child moves. A combining mark (Arabic harakat) stays with the letter before it,
/// so a tile is never a lone mark. Letters are kept in logical (reading) order: the first tile is the first letter.
List<String> wordTiles(String word) {
  final out = <String>[];
  for (final r in word.runes) {
    final isMark = (r >= 0x064B && r <= 0x065F) || r == 0x0670 || (r >= 0x0300 && r <= 0x036F);
    if (isMark && out.isNotEmpty) {
      out[out.length - 1] += String.fromCharCode(r);
    } else if (r != 0x20) {
      out.add(String.fromCharCode(r));
    }
  }
  return out;
}

/// The words offered for building: approved vocabulary of 2..6 letters that fits [age].
/// [english] selects the English names (only items that have one).
List<Vocab> buildableWords(int age, {required bool english}) => [
      for (final v in kVocab)
        if (age >= v.minAge && age <= v.maxAge && _fits(english ? v.en : v.ar)) v,
    ];

bool _fits(String? w) {
  if (w == null || w.contains(' ')) return false;
  final n = wordTiles(w).length;
  return n >= 2 && n <= 6;
}

/// One word being built. No widgets; every move can be undone, nothing is ever lost.
class WordBuilderState {
  final String target;
  final List<String> tiles; // shuffled
  final List<int> _placed = []; // indexes into tiles, in the order tapped
  bool _everWrong = false;
  bool _done = false;

  WordBuilderState(this.target, {Random? random}) : tiles = _shuffled(wordTiles(target), random ?? Random());

  static List<String> _shuffled(List<String> letters, Random r) {
    var t = [...letters]..shuffle(r);
    // Never start already solved (when the letters allow another order).
    var tries = 0;
    while (t.length > 1 && t.join() == letters.join() && letters.toSet().length > 1 && tries++ < 10) {
      t.shuffle(r);
    }
    return t;
  }

  List<int> get placedIndexes => List.unmodifiable(_placed);
  String get placed => [for (final i in _placed) tiles[i]].join();
  bool isUsed(int i) => _placed.contains(i);
  bool get isFull => _placed.length == tiles.length;
  bool get isCorrect => isFull && placed == target;
  bool get done => _done;

  /// True when the word was finished without any wrong full attempt.
  bool get firstTry => !_everWrong;

  /// Places tile [i]. Returns false when it is already used, or the word is already finished.
  bool place(int i) {
    if (_done || i < 0 || i >= tiles.length || isUsed(i)) return false;
    _placed.add(i);
    if (isFull) {
      if (isCorrect) {
        _done = true;
      } else {
        _everWrong = true;
      }
    }
    return true;
  }

  bool undo() {
    if (_done || _placed.isEmpty) return false;
    _placed.removeLast();
    return true;
  }

  void reset() {
    if (_done) return;
    _placed.clear();
  }
}

/// One word that can be built: from the reviewed vocabulary, or from the learning games' words (each with its own
/// picture and recording). [picture] is what [WordPicture] draws: an emoji, or `art:<file>`.
class BuildWord {
  final String key;
  final String word;
  final String picture;
  final String? vocabId;
  const BuildWord(this.key, this.word, this.picture, {this.vocabId});
}

/// How long the word is: the child (or a parent) picks it, any age may pick any level.
enum WordLevel { easy, middle, big }

bool fitsLevel(String word, WordLevel level) {
  final n = wordTiles(word).length;
  return switch (level) { WordLevel.easy => n <= 3, WordLevel.middle => n == 4, WordLevel.big => n >= 5 };
}

WordLevel levelForAge(int age) => age <= 3 ? WordLevel.easy : (age <= 5 ? WordLevel.middle : WordLevel.big);

/// The first letter a word is filed under: the hamza forms of alef are one letter.
String firstLetter(String word) {
  final c = wordTiles(word).first.substring(0, 1).toLowerCase();
  return const {'أ', 'إ', 'آ', 'ا'}.contains(c) ? 'أ' : c;
}

/// Every word that can be built in one language, each written once.
List<BuildWord> allBuildWords({required bool english}) {
  final out = <String, BuildWord>{};
  for (final v in kVocab) {
    final w = english ? v.en : v.ar;
    if (w == null || w.contains(' ')) continue;
    final n = wordTiles(w).length;
    if (n >= 2 && n <= 8) out[w] = BuildWord(v.id, w, v.emoji, vocabId: v.id);
  }
  for (final (w, art, _) in english ? kBankEn : kBankAr) {
    out.putIfAbsent(w, () => BuildWord('bank_$art', w, 'art:$art'));
  }
  return out.values.toList();
}

const _arLetterNames = <String, String>{
  'ا': 'ألف', 'أ': 'ألف', 'إ': 'ألف', 'آ': 'ألف', 'ب': 'باء', 'ت': 'تاء', 'ث': 'ثاء', 'ج': 'جيم', 'ح': 'حاء', 'خ': 'خاء',
  'د': 'دال', 'ذ': 'ذال', 'ر': 'راء', 'ز': 'زاي', 'س': 'سين', 'ش': 'شين', 'ص': 'صاد', 'ض': 'ضاد', 'ط': 'طاء', 'ظ': 'ظاء',
  'ع': 'عين', 'غ': 'غين', 'ف': 'فاء', 'ق': 'قاف', 'ك': 'كاف', 'ل': 'لام', 'م': 'ميم', 'ن': 'نون', 'ه': 'هاء', 'و': 'واو',
  'ي': 'ياء',
};

/// What is said when a tile is tapped (only if there is a recording of it: otherwise silent).
String letterName(String tile, {required bool english}) =>
    english ? tile.substring(0, 1).toUpperCase() : (_arLetterNames[tile.substring(0, 1)] ?? tile.substring(0, 1));

/// The words still to come for each (language, level, letter): nothing repeats until all of them were seen.
final Map<String, List<String>> _bags = {};

/// How many words make one round.
const kWordsPerRound = 5;

/// «ركّب الكلمة»: arrange the letters into the word shown by the picture. Wrong order only asks to try again;
/// the result is one skill event (`word_building`) plus a practice record, never a mastery claim.
class WordBuilderScreen extends StatefulWidget {
  final ChildProfile child;
  final bool english;
  final Random? random;

  /// Open on this vocabulary word (from the gallery) instead of a random one.
  final String? startVocabId;
  const WordBuilderScreen({super.key, required this.child, this.english = false, this.random, this.startVocabId});

  @override
  State<WordBuilderScreen> createState() => _WordBuilderScreenState();
}

class _WordBuilderScreenState extends State<WordBuilderScreen> {
  late final Random _r = widget.random ?? Random();
  late bool _english = widget.english;
  late WordLevel _level = levelForAge(widget.child.age);
  String? _letter; // null: any letter
  BuildWord? _item;
  WordBuilderState? _state;
  bool _wrongShown = false;
  bool _firstRound = true;
  int _built = 0; // in this round of five; not stored, not a score
  int? _hinted;

  @override
  void initState() {
    super.initState();
    _next();
  }

  @override
  void dispose() {
    AppAudio.stopSaying();
    super.dispose();
  }

  String get _lang => _english ? 'en' : 'ar';

  void _say(String text) => unawaited(AppAudio.say(text, lang: _lang));

  /// The words of the chosen level and letter; the level gives way when a letter has none at that length.
  List<BuildWord> _poolNow() {
    final all = allBuildWords(english: _english);
    final byLetter = _letter == null ? all : [for (final w in all) if (firstLetter(w.word) == _letter) w];
    final byLevel = [for (final w in byLetter) if (fitsLevel(w.word, _level)) w];
    return byLevel.isNotEmpty ? byLevel : byLetter;
  }

  void _next() {
    final pool = _poolNow();
    _hinted = null;
    _wrongShown = false;
    if (pool.isEmpty) {
      _item = null;
      _state = null;
      return;
    }
    BuildWord? v;
    final start = _firstRound ? widget.startVocabId : null;
    _firstRound = false;
    if (start != null) {
      for (final p in allBuildWords(english: _english)) {
        if (p.vocabId == start || p.key == start) v = p;
      }
    }
    if (v == null) {
      final bag = _bags.putIfAbsent('$_lang-${_level.name}-$_letter', () => []);
      final here = {for (final p in pool) p.word: p};
      bag.removeWhere((w) => !here.containsKey(w));
      if (bag.isEmpty) bag.addAll(here.keys.toList()..shuffle(_r));
      v = here[bag.removeLast()];
    }
    _item = v;
    _state = WordBuilderState(v!.word, random: _r);
  }

  /// A new word, said aloud so the child knows what to build.
  void _another() {
    setState(_next);
    final v = _item;
    if (v != null) _say(v.word);
  }

  void _choose(void Function() change) {
    setState(() {
      change();
      _built = 0;
      _next();
    });
    final v = _item;
    if (v != null) _say(v.word);
  }

  void _place(int i) {
    final s = _state!;
    if (!s.place(i)) return;
    setState(() {
      _wrongShown = s.isFull && !s.isCorrect;
      _hinted = null;
      if (s.done) _built++;
    });
    if (s.done) {
      final v = _item!;
      _say(v.word);
      unawaited(ProgressStore.record('word_building', s.firstTry, detail: v.word, childId: widget.child.id));
      final id = v.vocabId;
      if (id != null) unawaited(LearningRecords.add(widget.child.id, RecordType.word, id, Evidence.practice));
      unawaited(_saveToGallery(v));
    } else {
      _say(letterName(s.tiles[i], english: _english));
    }
  }

  /// Puts the next right letter in its place, taking back anything that was wrong first.
  void _hint() {
    final s = _state!;
    if (s.done) return;
    final target = wordTiles(s.target);
    var right = 0;
    final placed = s.placedIndexes;
    while (right < placed.length && s.tiles[placed[right]] == target[right]) {
      right++;
    }
    setState(() {
      while (s.placedIndexes.length > right) {
        s.undo();
      }
      _wrongShown = false;
      for (var i = 0; i < s.tiles.length; i++) {
        if (!s.isUsed(i) && s.tiles[i] == target[right]) {
          _hinted = i;
          break;
        }
      }
    });
    if (_hinted != null) _say(letterName(s.tiles[_hinted!], english: _english));
  }

  /// A word the child built is kept in the private gallery (one entry per word and language, so it is never duplicated).
  /// Saving never gives a star and a failed save changes nothing for the child.
  Future<void> _saveToGallery(BuildWord v) async {
    try {
      await FamilyGallery.save(Creation(
        'w_${v.key}_$_lang',
        widget.child.id,
        CreationKind.word,
        FamilyGallery.today(),
        {'w': v.word, 'v': v.vocabId ?? v.key, 'e': v.picture, 'lang': _lang},
      ));
    } catch (_) {}
  }

  static const _tileColors = [Color(0xFFFFC83D), Color(0xFFFF8FB8), Color(0xFF7FD3F7), Color(0xFF8FE0A8), Color(0xFFC6A8FF), Color(0xFFFFAB7A)];

  /// One empty place per letter, filled in the order tapped.
  Widget _places(WordBuilderState s, double size) => Wrap(
        spacing: 6,
        runSpacing: 6,
        alignment: WrapAlignment.center,
        children: [
          for (var i = 0; i < s.tiles.length; i++)
            Container(
              width: size,
              height: size + 8,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: s.done
                    ? const Color(0xFFD7F5DF)
                    : i < s.placedIndexes.length
                        ? const Color(0xFFFFF3C4)
                        : const Color(0xFFEFE8FF),
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: s.done ? const Color(0xFF2E9E5B) : const Color(0xFF9B83F2), width: 3),
              ),
              child: i < s.placedIndexes.length
                  ? FittedBox(child: Text(s.tiles[s.placedIndexes[i]], style: const TextStyle(fontSize: 38, fontWeight: FontWeight.w900, color: RC.ink)))
                  : null,
            ),
        ],
      );

  Widget _tiles(WordBuilderState s, double size) => Wrap(
        spacing: 10,
        runSpacing: 10,
        alignment: WrapAlignment.center,
        children: [
          for (var i = 0; i < s.tiles.length; i++)
            FocusableTap(
              onTap: s.isUsed(i) ? null : () => _place(i),
              semanticLabel: tr2('حرف ${s.tiles[i]}', 'Letter ${s.tiles[i]}'),
              child: Opacity(
                opacity: s.isUsed(i) ? 0.25 : 1,
                child: Container(
                  width: size,
                  height: size,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: _tileColors[i % _tileColors.length],
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: _hinted == i ? const Color(0xFF2E9E5B) : Colors.white, width: _hinted == i ? 6 : 3),
                    boxShadow: const [BoxShadow(color: Color(0x44000000), blurRadius: 3, offset: Offset(0, 4))],
                  ),
                  child: Text(s.tiles[i], textScaler: TextScaler.noScaling, style: TextStyle(fontSize: size * 0.52, fontWeight: FontWeight.w900, color: RC.ink)),
                ),
              ),
            ),
        ],
      );

  Future<void> _pickLetter() async {
    final letters = {for (final w in allBuildWords(english: _english)) firstLetter(w.word)}.toList()..sort();
    final picked = await showModalBottomSheet<String>(
      context: context,
      isScrollControlled: true,
      builder: (c) => SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(12),
          child: Directionality(
            textDirection: _english ? TextDirection.ltr : TextDirection.rtl,
            child: Wrap(
              spacing: 8,
              runSpacing: 8,
              alignment: WrapAlignment.center,
              children: [
                ActionChip(label: Text(tr2('كل الحروف', 'All letters')), onPressed: () => Navigator.pop(c, '')),
                for (final l in letters)
                  FilledButton(
                    key: ValueKey('wb-letter-$l'),
                    style: FilledButton.styleFrom(minimumSize: const Size(56, 56), padding: EdgeInsets.zero),
                    onPressed: () => Navigator.pop(c, l),
                    child: Text(_english ? l.toUpperCase() : l, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900)),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
    if (picked == null || !mounted) return;
    _choose(() => _letter = picked.isEmpty ? null : picked);
  }

  Widget _choices() {
    final names = {WordLevel.easy: tr2('سهلة', 'Short'), WordLevel.middle: tr2('وسط', 'Middle'), WordLevel.big: tr2('كبيرة', 'Long')};
    return Wrap(
      spacing: 6,
      runSpacing: 4,
      alignment: WrapAlignment.center,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        for (final l in WordLevel.values)
          ChoiceChip(
            key: ValueKey('wb-level-${l.name}'),
            label: Text(names[l]!, style: const TextStyle(fontWeight: FontWeight.w800)),
            selected: _level == l,
            onSelected: (_) => _choose(() => _level = l),
          ),
        ActionChip(
          key: const Key('wb-letters'),
          avatar: const Icon(Icons.sort_by_alpha_rounded, size: 18),
          label: Text(_letter == null ? tr2('اختر حرفاً', 'Pick a letter') : tr2('حرف $_letter', 'Letter ${_letter!.toUpperCase()}'), style: const TextStyle(fontWeight: FontWeight.w800)),
          onPressed: _pickLetter,
        ),
      ],
    );
  }

  Widget _dots() => Row(mainAxisSize: MainAxisSize.min, children: [
        for (var i = 0; i < kWordsPerRound; i++)
          Padding(padding: const EdgeInsets.all(3), child: Icon(Icons.circle, size: 14, color: i < _built ? RC.good : Colors.black12)),
      ]);

  @override
  Widget build(BuildContext context) {
    final s = _state;
    final v = _item;
    final dir = _english ? TextDirection.ltr : TextDirection.rtl;
    Widget card(Widget child) => Container(
          padding: const EdgeInsets.all(10),
          decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.94), borderRadius: BorderRadius.circular(28)),
          child: child,
        );
    Widget body;
    if (s == null || v == null) {
      body = Center(
        child: card(Column(mainAxisSize: MainAxisSize.min, children: [
          _choices(),
          Text(tr2('لا توجد كلمات هنا بعد.', 'No words here yet.'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 18, color: RC.ink)),
        ])),
      );
    } else {
      body = LayoutBuilder(builder: (context, box) {
        final wide = box.maxWidth > box.maxHeight * 1.15;
        final paneWidth = wide ? box.maxWidth * 0.62 - 44 : box.maxWidth.clamp(0.0, 560.0) - 44;
        final n = s.tiles.length;
        final place = ((paneWidth - (n - 1) * 6) / n).clamp(34.0, wide ? min(64.0, box.maxHeight * 0.17) : 64.0).toDouble();
        final tile = ((paneWidth - (n - 1) * 10) / n).clamp(52.0, wide ? max(52.0, min(68.0, box.maxHeight * 0.2)) : 68.0).toDouble();
        final picture = (box.maxHeight * (wide ? 0.34 : 0.2)).clamp(80.0, 210.0).toDouble();
        final clue = Column(mainAxisSize: MainAxisSize.min, children: [
          Semantics(
            label: tr2('الصورة: ${v.word}', 'Picture hint: ${v.word}'),
            child: PopOnChange(trigger: s.done, child: Appear(key: ValueKey('wb_picture_${v.key}'), child: WordPicture(v.picture, size: picture))),
          ),
          const SizedBox(height: 6),
          AudioButton(text: v.word, lang: _lang, label: tr2('استمع', 'Listen')),
          const SizedBox(height: 4),
          _dots(),
        ]);
        final message = s.done
            ? (_built >= kWordsPerRound
                ? tr2('خلصت خمس كلمات! 🎉', 'Five words built! 🎉')
                : (s.firstTry ? tr2('أحسنت! 🌟', 'Well done! 🌟') : tr2('أحسنت، وصلت للكلمة! 🌟', 'You found the word! 🌟')))
            : _wrongShown
                ? tr2('قريب! اضغط «تراجع» وجرّب ترتيباً آخر 🌈', 'Close! Press undo and try another order 🌈')
                : '';
        final board = Column(mainAxisSize: MainAxisSize.min, children: [
          _choices(),
          const SizedBox(height: 6),
          Directionality(
            textDirection: dir,
            child: Column(key: const Key('wb-placed'), children: [
              _places(s, place),
              // the word as it is really written (letters joined) once something is placed
              SizedBox(
                height: wide ? 46 : 60,
                child: Center(
                  child: Semantics(
                    liveRegion: true,
                    label: s.placed.isEmpty ? tr2('الكلمة فارغة', 'The word is empty') : s.placed,
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      child: Text(s.placed.isEmpty ? '…' : s.placed, style: const TextStyle(fontSize: 42, fontWeight: FontWeight.w900, color: RC.ink)),
                    ),
                  ),
                ),
              ),
            ]),
          ),
          if (message.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(bottom: 6),
              child: Text(message, textAlign: TextAlign.center, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: RC.ink)),
            ),
          if (!s.done) Directionality(textDirection: dir, child: _tiles(s, tile)),
          const SizedBox(height: 10),
          Wrap(spacing: 10, runSpacing: 8, alignment: WrapAlignment.center, children: [
            if (!s.done) ...[
              OutlinedButton.icon(
                style: OutlinedButton.styleFrom(minimumSize: const Size(100, 52)),
                onPressed: s.placed.isEmpty ? null : () => setState(() {
                      s.undo();
                      _wrongShown = false;
                    }),
                icon: const Icon(Icons.undo_rounded),
                label: Text(tr2('تراجع', 'Undo')),
              ),
              OutlinedButton.icon(
                style: OutlinedButton.styleFrom(minimumSize: const Size(100, 52)),
                onPressed: s.placed.isEmpty ? null : () => setState(() {
                      s.reset();
                      _wrongShown = false;
                    }),
                icon: const Icon(Icons.refresh_rounded),
                label: Text(tr2('من جديد', 'Start over')),
              ),
              OutlinedButton.icon(
                key: const Key('wb-hint'),
                style: OutlinedButton.styleFrom(minimumSize: const Size(100, 52)),
                onPressed: _hint,
                icon: const Icon(Icons.lightbulb_rounded),
                label: Text(tr2('تلميح', 'Hint')),
              ),
              OutlinedButton.icon(
                key: const Key('wb-skip'),
                style: OutlinedButton.styleFrom(minimumSize: const Size(100, 52)),
                onPressed: _another,
                icon: const Icon(Icons.skip_next_rounded),
                label: Text(tr2('كلمة أخرى', 'Another word')),
              ),
            ] else
              StudioButton(
                icon: Icons.arrow_forward_rounded,
                label: tr2('كلمة جديدة', 'New word'),
                color: const Color(0xFF2E9E5B),
                onPressed: () {
                  if (_built >= kWordsPerRound) _built = 0;
                  _another();
                },
              ),
          ]),
        ]);
        final content = Center(
          child: ConstrainedBox(
            constraints: BoxConstraints(maxWidth: wide ? 1100 : 560),
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(8),
              child: card(wide
                  ? Row(textDirection: TextDirection.ltr, children: [
                      Expanded(flex: 62, child: board),
                      Expanded(flex: 38, child: clue),
                    ])
                  : Column(mainAxisSize: MainAxisSize.min, children: [clue, const SizedBox(height: 8), board])),
            ),
          ),
        );
        return s.done ? Cheer(key: ValueKey('wb_cheer_${v.key}'), child: content) : content;
      });
    }
    return Scaffold(
      appBar: studioBar(tr2('ركّب الكلمة', 'Build the word'), actions: [
        TextButton(
          onPressed: () => _choose(() {
            _english = !_english;
            _letter = null;
          }),
          child: Text(_english ? 'عربي' : 'English', style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w900)),
        ),
      ]),
      body: StudioBackdrop(child: SafeArea(child: body)),
    );
  }
}
