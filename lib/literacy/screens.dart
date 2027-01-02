import '../design/worlds.dart';
import 'dart:math';

import 'package:flutter/material.dart';

import '../journey/models.dart';
import '../journey/ui/kit.dart';
import '../journey/ui/quiz_view.dart' show ItemResult;
import '../library/learning_records.dart';
import '../library/lesson_engine.dart';
import '../library/lesson_runner.dart';
import '../media/audio.dart';
import '../media/audio_button.dart';
import '../media/audio_manifest.dart';
import '../l10n/strings.dart';
import 'exercises.dart';
import 'guided_lesson.dart';
import 'letters_data.dart';
import 'mastery.dart';
import 'tracing.dart';
import 'word_tiles.dart';
import '../journey/resume.dart';
import 'adaptive.dart';
import 'adaptive_session.dart';
import '../design/app_bar.dart';

/// Updates the spaced-review state of every letter in [results]: a letter
/// moves up only if all of its questions in this session were right first time.
Future<void> recordLetterResults(String childId, List<ItemResult> results) async {
  final byLetter = <String, List<ItemResult>>{};
  for (final r in results) {
    final ref = r.ref;
    if (ref != null && ref.startsWith('letter:')) {
      byLetter.putIfAbsent(ref.substring(7), () => []).add(r);
    }
  }
  for (final e in byLetter.entries) {
    await LiteracyStore.record(childId, e.key, e.value.every((r) => r.ok));
    await ResumeStore.clear(childId, 'letter', e.key);
  }
}

Color _boxColor(LetterState? s) {
  if (s == null) return Colors.white;
  if (s.mastered) return RC.mint;
  if (s.box >= 1) return RC.yellow.withAlpha(160);
  return RC.peach.withAlpha(160);
}

/// «تعلّم الحروف»: the letter grid, today's review and the next steps.
class LettersHomeScreen extends StatefulWidget {
  final ChildProfile child;
  const LettersHomeScreen({super.key, required this.child});

  @override
  State<LettersHomeScreen> createState() => _LettersHomeScreenState();
}

class _LettersHomeScreenState extends State<LettersHomeScreen> {
  Map<String, LetterState> _states = {};
  LiteracyConfig _cfg = const LiteracyConfig();
  List<String> _due = [];
  AdaptivePlan _plan = const AdaptivePlan([], false, null);
  bool _loaded = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final states = await LiteracyStore.statesOf(widget.child.id);
    final cfg = await LiteracyStore.config();
    final due = await LiteracyStore.due(widget.child.id);
    if (!mounted) return;
    setState(() {
      _states = states;
      _cfg = cfg;
      _due = due;
      _plan = planLetters(states: states, unlocked: LiteracyStore.unlocked(states, cfg), today: DateTime.now());
      _loaded = true;
    });
  }

  Future<void> _open(Widget screen) async {
    await Navigator.push(context, MaterialPageRoute(builder: (_) => screen));
    if (mounted) _load();
  }

  /// Letter tiles grow with the text size so large text never clips them.
  double _scale(BuildContext context) => MediaQuery.textScalerOf(context).scale(1).clamp(1.0, 2.0);

  @override
  Widget build(BuildContext context) {
    final unlocked = LiteracyStore.unlocked(_states, _cfg).map((l) => l.letter).toSet();
    final practised = _states.values.where((s) => s.box >= 1).length;
    final readingOpen = _cfg.unlockAll || practised >= 8;
    final wordsOpen = practised >= 3 || _cfg.unlockAll;
    final id = widget.child.id;
    return Scaffold(
      backgroundColor: kWorldPalettes[RWorld.forest]!.top, // the app bar blends into the sky
      appBar: RAppBar(
        backgroundColor: Colors.transparent,
        foregroundColor: RC.ink,
        title: Text(loc('تعلّم الحروف'),
            style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
      ),
      body: PastelBackground(
        world: RWorld.forest,
        child: SafeArea(
          child: !_loaded
              ? const Center(child: CircularProgressIndicator())
              : ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    _AdaptiveCard(
                      plan: _plan,
                      onStart: () => _open(LessonRunnerScreen(
                        child: widget.child,
                        kind: LessonKind.pictureToWord,
                        title: loc('خطة اليوم'),
                        contentBuilder: () => QuizContent(questionsForPlan(_plan)),
                        onResults: (r) => recordLetterResults(id, r),
                      )),
                      onNewLetter: (l) => _open(LetterLessonScreen(child: widget.child, letter: l)),
                    ),
                    Wrap(
                      spacing: 10,
                      runSpacing: 10,
                      alignment: WrapAlignment.center,
                      children: [
                        if (_due.isNotEmpty)
                          FilledButton.icon(
                            onPressed: () => _open(LessonRunnerScreen(
                              child: widget.child,
                              kind: LessonKind.pictureToWord,
                              title: loc('مراجعة اليوم'),
                              contentBuilder: () => QuizContent(reviewSession([
                                for (final l in _due) if (letterOf(l) != null) letterOf(l)!,
                              ])),
                              onResults: (r) => recordLetterResults(id, r),
                            )),
                            icon: const Icon(Icons.history_rounded),
                            label: Text(tr2('مراجعة اليوم (${_due.length})', 'Today\'s review (${_due.length})')),
                          ),
                        OutlinedButton.icon(
                          onPressed: wordsOpen
                              ? () => _open(_wordTiles(widget.child, _states, _cfg))
                              : null,
                          icon: const Icon(Icons.extension_rounded),
                          label: Text(loc('كوّن كلمات')),
                        ),
                        OutlinedButton.icon(
                          onPressed: readingOpen
                              ? () => _open(LessonRunnerScreen(
                                    child: widget.child,
                                    kind: LessonKind.wordToPicture,
                                    title: loc('اقرأ وافهم'),
                                    contentBuilder: () {
                                      final r = Random();
                                      return QuizContent([
                                        blendQuestion(r),
                                        readingQuestion(r),
                                        blendQuestion(r),
                                        readingQuestion(r),
                                      ]);
                                    },
                                  ))
                              : null,
                          icon: const Icon(Icons.menu_book_rounded),
                          label: Text(loc('اقرأ وافهم')),
                        ),
                      ],
                    ),
                    if (!wordsOpen || !readingOpen)
                      Padding(
                        padding: EdgeInsets.only(top: 8),
                        child: Text(
                          loc('تُفتح «كوّن كلمات» بعد تدرّب 3 حروف، و«اقرأ وافهم» بعد 8 حروف (يمكن للأهل تغيير ذلك).'),
                          textAlign: TextAlign.center,
                          style: TextStyle(fontSize: 14, color: RC.ink),
                        ),
                      ),
                    const SizedBox(height: 14),
                    Wrap(
                      spacing: 10,
                      runSpacing: 10,
                      alignment: WrapAlignment.center,
                      children: [
                        for (final l in letterOrder(_cfg.order))
                          SizedBox(
                            width: 72 * _scale(context),
                            height: 84 * _scale(context),
                            child: RCard(
                              color: unlocked.contains(l.letter) ? _boxColor(_states[l.letter]) : Colors.black12,
                              padding: EdgeInsets.zero,
                              semanticLabel: unlocked.contains(l.letter)
                                  ? tr2('حرف ${l.name}${_states[l.letter]?.mastered == true ? loc('، متقن') : ''}', 'Letter ${l.name}${_states[l.letter]?.mastered == true ? ', mastered' : ''}')
                                  : tr2('حرف ${l.name}، مقفل', 'Letter ${l.name}, locked'),
                              onTap: unlocked.contains(l.letter)
                                  ? () => _open(LetterLessonScreen(child: widget.child, letter: l))
                                  : null,
                              child: Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  unlocked.contains(l.letter)
                                      ? Text(l.letter,
                                          style: const TextStyle(fontSize: 38, fontWeight: FontWeight.w900, color: RC.ink))
                                      : const Icon(Icons.lock_rounded, color: Colors.black38),
                                  FittedBox(
                                    fit: BoxFit.scaleDown,
                                    child: Text(l.name, style: const TextStyle(fontSize: 12, color: RC.ink)),
                                  ),
                                ],
                              ),
                            ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Text(loc('أبيض: جديد · برتقالي: بداية · أصفر: تتدرّب · أخضر: أتقنته'),
                        textAlign: TextAlign.center, style: TextStyle(fontSize: 13, color: RC.ink)),
                  ],
                ),
        ),
      ),
    );
  }
}

Widget _wordTiles(ChildProfile child, Map<String, LetterState> states, LiteracyConfig cfg) {
  final known = {
    for (final l in LiteracyStore.unlocked(states, cfg))
      for (final w in l.words)
        if (w.word.length >= 3 && w.word.length <= 5) w.word: w,
  }.values.toList()
    ..shuffle();
  final words = known.take(4).toList();
  return LessonRunnerScreen(
    child: child,
    kind: LessonKind.wordToPicture,
    title: loc('كوّن الكلمة'),
    customBuilder: (done) => WordTilesView(words: words, onFinished: done),
  );
}

/// One letter: its name, its sound, its forms, and words with pictures; then
/// the exercises.
class LetterLessonScreen extends StatefulWidget {
  final ChildProfile child;
  final ArabicLetter letter;
  const LetterLessonScreen({super.key, required this.child, required this.letter});

  @override
  State<LetterLessonScreen> createState() => _LetterLessonScreenState();
}

class _LetterLessonScreenState extends State<LetterLessonScreen> {
  @override
  void initState() {
    super.initState();
    // Looking at the lesson is exposure, not mastery.
    LearningRecords.add(widget.child.id, RecordType.letter, widget.letter.letter, Evidence.exposure);
    ResumeStore.mark(widget.child.id, 'letter', widget.letter.letter);
  }

  Widget _form(String label, String glyph) => Column(
        children: [
          Text(glyph, style: const TextStyle(fontSize: 40, fontWeight: FontWeight.w900, color: RC.ink)),
          Text(label, style: const TextStyle(fontSize: 12, color: RC.ink)),
        ],
      );

  @override
  Widget build(BuildContext context) {
    final l = widget.letter;
    final id = widget.child.id;
    Widget run(String title, ActivityContent Function() build) => LessonRunnerScreen(
          child: widget.child,
          kind: LessonKind.pictureToWord,
          title: title,
          contentBuilder: build,
          onResults: (r) => recordLetterResults(id, r),
        );
    return Scaffold(
      backgroundColor: kWorldPalettes[RWorld.forest]!.top, // the app bar blends into the sky
      appBar: RAppBar(
        backgroundColor: Colors.transparent,
        foregroundColor: RC.ink,
        title: Text(tr2('حرف ${l.name}', 'Letter ${l.name}'),
            style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
      ),
      body: PastelBackground(
        world: RWorld.forest,
        child: SafeArea(
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              RCard(
                child: Column(
                  children: [
                    Semantics(
                      label: tr2('الحرف ${l.name}', 'The letter ${l.name}'),
                      child: Text(l.letter,
                          style: const TextStyle(fontSize: 150, fontWeight: FontWeight.w900, color: RC.ink, height: 1.1)),
                    ),
                    Text(tr2('اسمه: ${l.name}', 'Name: ${l.name}'), style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800, color: RC.ink)),
                    Text(tr2('صوته: ${l.soundFatha}   ${l.soundDamma}   ${l.soundKasra}', 'Sound: ${l.soundFatha}   ${l.soundDamma}   ${l.soundKasra}'),
                        style: const TextStyle(fontSize: 24, color: RC.ink)),
                    const SizedBox(height: 8),
                    Wrap(
                      spacing: 10,
                      alignment: WrapAlignment.center,
                      children: [
                        AudioButton(assetId: letterAudioId(l, 'name'), label: loc('اسمع الاسم')),
                        AudioButton(assetId: letterAudioId(l, 'sound'), label: loc('اسمع الصوت'), filled: false),
                      ],
                    ),
                    const AudioNotice(),
                    const SizedBox(height: 10),
                    Wrap(
                      alignment: WrapAlignment.spaceEvenly,
                      spacing: 18,
                      runSpacing: 6,
                      children: [
                        _form(loc('منفصل'), l.isolated),
                        _form(loc('في البداية'), l.initial),
                        _form(loc('في الوسط'), l.medial),
                        _form(loc('في النهاية'), l.end),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              RCard(
                color: RC.yellow.withAlpha(110),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(loc('كلمات فيها هذا الحرف'),
                        style: TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: RC.ink)),
                    const SizedBox(height: 6),
                    for (final (w, pos) in l.placedWords)
                      ListTile(
                        dense: true,
                        contentPadding: EdgeInsets.zero,
                        leading: Text(w.emoji, style: const TextStyle(fontSize: 36)),
                        title: Text(w.word, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                        subtitle: Text('${l.letter} ${pos.label}'),
                        trailing: IconButton(
                          tooltip: tr2('استمع إلى ${w.word}', 'Listen to ${w.word}'),
                          icon: const Icon(Icons.volume_up_rounded),
                          onPressed: () => AppAudio.service.play(wordAudioId(w.word)),
                        ),
                      ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 10,
                runSpacing: 10,
                alignment: WrapAlignment.center,
                children: [
                  FilledButton.icon(
                    onPressed: () => Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => GuidedLetterLesson(child: widget.child, letter: l)),
                    ),
                    icon: const Icon(Icons.school_rounded),
                    label: Text(context.tr('let.start')),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => run(tr2('تمرين حرف ${l.name}', 'Practice the letter ${l.name}'), () => QuizContent(letterSession(l)))),
                    ),
                    icon: const Icon(Icons.play_arrow_rounded),
                    label: Text(loc('تمرين الحرف')),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) => run(loc('المقاطع'), () {
                          final r = Random();
                          return QuizContent([syllableQuestion(l, r), syllableQuestion(l, r), blendQuestion(r)]);
                        }),
                      ),
                    ),
                    icon: const Icon(Icons.record_voice_over_rounded),
                    label: Text(loc('المقاطع')),
                  ),
                  OutlinedButton.icon(
                    onPressed: () {
                      final words = [for (final w in l.words) if (w.word.length >= 3 && w.word.length <= 5) w];
                      if (words.isEmpty) return;
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => LessonRunnerScreen(
                            child: widget.child,
                            kind: LessonKind.wordToPicture,
                            title: loc('كوّن الكلمة'),
                            customBuilder: (done) => WordTilesView(words: words.take(3).toList(), onFinished: done),
                          ),
                        ),
                      );
                    },
                    icon: const Icon(Icons.extension_rounded),
                    label: Text(loc('كوّن كلمة')),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => _TraceScreen(child: widget.child, letter: l)),
                    ),
                    icon: const Icon(Icons.draw_rounded),
                    label: Text(loc('تتبّع الحرف')),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _TraceScreen extends StatelessWidget {
  final ChildProfile child;
  final ArabicLetter letter;
  const _TraceScreen({required this.child, required this.letter});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: kWorldPalettes[RWorld.forest]!.top, // the app bar blends into the sky
      appBar: RAppBar(
        backgroundColor: Colors.transparent,
        foregroundColor: RC.ink,
        title: Text(tr2('تتبّع حرف ${letter.name}', 'Trace the letter ${letter.name}'),
            style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
      ),
      body: PastelBackground(
        world: RWorld.forest,
        child: SafeArea(
          child: TracingView(
            letter: letter,
            onDone: () async {
              // Tracing is practice; it never counts as mastery.
              await LearningRecords.add(child.id, RecordType.letter, letter.letter, Evidence.practice);
              if (context.mounted) Navigator.pop(context);
            },
          ),
        ),
      ),
    );
  }
}

/// Today's adaptive plan with the reason behind every step.
class _AdaptiveCard extends StatelessWidget {
  final AdaptivePlan plan;
  final VoidCallback onStart;
  final void Function(ArabicLetter) onNewLetter;
  const _AdaptiveCard({required this.plan, required this.onStart, required this.onNewLetter});

  String _label(AdaptiveAction a) => switch (a) {
        AdaptiveAction.review => loc('مراجعة'),
        AdaptiveAction.simplify => loc('خطوة أسهل'),
        AdaptiveAction.learnNew => loc('حرف جديد'),
        AdaptiveAction.challenge => loc('تحدّي'),
      };

  @override
  Widget build(BuildContext context) {
    final practice = [for (final s in plan.steps) if (s.action != AdaptiveAction.learnNew) s];
    final fresh = plan.of(AdaptiveAction.learnNew);
    if (plan.steps.isEmpty && plan.pauseReason == null) return const SizedBox.shrink();
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: RCard(
        color: Colors.white,
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(loc('خطة اليوم'), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: RC.ink)),
            const SizedBox(height: 6),
            for (final s in plan.steps)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 3),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(s.letter, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w900, color: RC.ink)),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text('${_label(s.action)} · ${s.reason}', style: const TextStyle(fontSize: 13, color: RC.ink)),
                    ),
                  ],
                ),
              ),
            if (plan.pauseReason != null)
              Padding(
                padding: const EdgeInsets.only(top: 4),
                child: Text(plan.pauseReason!, style: const TextStyle(fontSize: 13, color: RC.ink, fontStyle: FontStyle.italic)),
              ),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                if (practice.isNotEmpty)
                  FilledButton.icon(onPressed: onStart, icon: const Icon(Icons.play_arrow_rounded), label: Text(loc('ابدأ'))),
                for (final s in fresh)
                  if (letterOf(s.letter) != null)
                    OutlinedButton(onPressed: () => onNewLetter(letterOf(s.letter)!), child: Text(tr2('تعلّم حرف ${s.letter}', 'Learn the letter ${s.letter}'))),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
