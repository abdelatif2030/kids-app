import '../../age_scope.dart';
import '../../design/layout.dart';
import 'dart:typed_data';

import 'package:flutter/material.dart';

import '../avatars.dart';
import '../lands.dart';
import '../../data_reset.dart';
import '../models.dart';
import '../repository.dart';
import 'kit.dart';
import 'look_picker.dart';
import 'onboarding.dart';
import '../../l10n/strings.dart';
import '../../design/app_bar.dart';

/// A child profile being edited (before it is saved).
class ProfileDraft {
  String nickname = '';
  int age = 5;
  final Set<String> goals = {};
  final Set<String> interests = {};
  List<String> plan = [for (final l in kLands) l.id];
  int dailyCount = 3;
  int bias = 0;
  String learnLang = 'both';
  Map<String, double> assessment = {};
  String? gender;
  String? avatar;
  String? birth; // 'YYYY-MM'

  /// Real photo: only used when [photoConsent] is true. [photoBytes] is a newly picked photo;
  /// [hadPhoto] says the child already had one; [removePhoto] asks to delete it.
  bool photoConsent = false;
  Uint8List? photoBytes;
  bool hadPhoto = false;
  bool removePhoto = false;

  ProfileDraft();

  /// Sets the birth month and, when it gives an age of 1-12, the age too.
  void setBirth(int? year, int month, DateTime now) {
    if (year == null) return;
    birth = '$year-${month.toString().padLeft(2, '0')}';
    final a = ageFromBirth(birth, now);
    if (a != null) age = a.clamp(1, 12);
  }

  bool get willHavePhoto => photoConsent && (photoBytes != null || (hadPhoto && !removePhoto));

  /// Saves or deletes the photo for [childId] to match this draft. Call after the profile is saved.
  Future<void> applyPhoto(String childId) async {
    if (!photoConsent || removePhoto) {
      if (hadPhoto || removePhoto) await ChildPhotoStore.delete(childId);
      return;
    }
    final b = photoBytes;
    if (b != null) await ChildPhotoStore.save(childId, b);
  }

  factory ProfileDraft.from(ChildProfile p) => ProfileDraft()
    ..nickname = p.nickname
    ..age = p.age
    ..goals.addAll(p.goals)
    ..interests.addAll(p.interests)
    // An empty plan means "every land" everywhere else, so show it that way.
    ..plan = p.plan.isEmpty ? [for (final l in kLands) l.id] : [...p.plan]
    ..dailyCount = p.dailyCount
    ..bias = p.bias
    ..learnLang = p.learnLang
    ..assessment = {...p.assessment}
    ..gender = p.gender
    ..avatar = p.avatar
    ..birth = p.birth
    ..hadPhoto = p.hasPhoto
    ..photoConsent = p.hasPhoto;

  ChildProfile toProfile(String id, {String? accessory}) => ChildProfile(
        id: id,
        nickname: nickname.trim(),
        age: age,
        interests: interests.toList(),
        goals: goals.toList(),
        plan: plan,
        dailyCount: dailyCount,
        bias: bias,
        learnLang: learnLang,
        accessory: accessory,
        assessment: assessment,
        gender: gender,
        avatar: avatar,
        birth: birth,
        hasPhoto: willHavePhoto,
      );
}

/// Nickname, age, goals and interests. Only a nickname is asked for: no real
/// name, photo, or any other personal detail.
class BasicsForm extends StatefulWidget {
  final ProfileDraft draft;
  final VoidCallback onChanged;

  /// 0 = nickname and age, 1 = goals and interests, null = everything.
  final int? section;
  const BasicsForm({super.key, required this.draft, required this.onChanged, this.section});

  @override
  State<BasicsForm> createState() => _BasicsFormState();
}

class _BasicsFormState extends State<BasicsForm> {
  late final _name = TextEditingController(text: widget.draft.nickname);

  @override
  void dispose() {
    _name.dispose();
    super.dispose();
  }

  void _changed(VoidCallback f) {
    setState(f);
    widget.onChanged();
  }

  @override
  Widget build(BuildContext context) {
    final d = widget.draft;
    final first = widget.section == null || widget.section == 0;
    final second = widget.section == null || widget.section == 1;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (first) ...[
        TextField(
          controller: _name,
          maxLength: 20,
          textInputAction: TextInputAction.done,
          decoration: InputDecoration(
            labelText: loc('اسم الطفل أو لقبه'),
            helperText: loc('يكفي لقب لطيف، لا تكتب الاسم الكامل'),
            filled: true,
            fillColor: Colors.white,
          ),
          onChanged: (v) {
            d.nickname = v;
            widget.onChanged();
          },
        ),
        const SizedBox(height: 12),
        ProfileLookPicker(draft: d, onChanged: widget.onChanged),
        const SizedBox(height: 12),
        Text(loc('العمر'), style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
        const SizedBox(height: 6),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final a in ageChoices(current: d.age))
              ChoiceChip(
                label: Text('$a', style: const TextStyle(fontSize: 18)),
                selected: d.age == a,
                onSelected: (_) => _changed(() => d.age = a),
              ),
          ],
        ),
        ],
        if (first) ...[
          const SizedBox(height: 12),
          Text(trKey('ob.child.learnLang'), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
          const SizedBox(height: 6),
          Wrap(
            spacing: 8,
            children: [
              for (final l in ['ar', 'en', 'both'])
                ChoiceChip(
                  label: Text(trKey('ob.learn.$l'), style: const TextStyle(fontSize: 18)),
                  selected: d.learnLang == l,
                  onSelected: (_) => _changed(() => d.learnLang = l),
                ),
            ],
          ),
        ],
        if (first && second) const SizedBox(height: 16),
        if (second) ...[
        Text(loc('ماذا تريد أن يتعلم طفلك؟'),
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
        const SizedBox(height: 6),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final g in kGoals)
              FilterChip(
                label: Text(g.title, style: const TextStyle(fontSize: 16)),
                selected: d.goals.contains(g.id),
                onSelected: (on) => _changed(() => on ? d.goals.add(g.id) : d.goals.remove(g.id)),
              ),
          ],
        ),
        const SizedBox(height: 16),
        Text(loc('ما الذي يحبه؟'),
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
        const SizedBox(height: 6),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final l in kLands)
              FilterChip(
                avatar: Icon(l.icon, size: 18, color: l.color),
                label: Text(l.title, style: const TextStyle(fontSize: 16)),
                selected: d.interests.contains(l.id),
                onSelected: (on) => _changed(() => on ? d.interests.add(l.id) : d.interests.remove(l.id)),
              ),
          ],
        ),
        ],
      ],
    );
  }
}

/// Review and edit the learning plan: which lands, in what order, how many
/// activities a day, and how hard. The parent always has the last word.
class PlanEditor extends StatefulWidget {
  final ProfileDraft draft;
  final VoidCallback onChanged;
  const PlanEditor({super.key, required this.draft, required this.onChanged});

  @override
  State<PlanEditor> createState() => _PlanEditorState();
}

class _PlanEditorState extends State<PlanEditor> {
  /// Included lands first (in plan order), then the ones left out.
  late final List<String> _order = [
    ...widget.draft.plan,
    for (final l in kLands)
      if (!widget.draft.plan.contains(l.id)) l.id,
  ];

  void _commit() {
    final included = widget.draft.plan.toSet();
    widget.draft.plan = [for (final id in _order) if (included.contains(id)) id];
    widget.onChanged();
    setState(() {});
  }

  void _toggle(String id, bool on) {
    final included = widget.draft.plan.toSet();
    on ? included.add(id) : included.remove(id);
    widget.draft.plan = [for (final x in _order) if (included.contains(x)) x];
    widget.onChanged();
    setState(() {});
  }

  void _move(int index, int delta) {
    final to = index + delta;
    if (to < 0 || to >= _order.length) return;
    final id = _order.removeAt(index);
    _order.insert(to, id);
    _commit();
  }

  @override
  Widget build(BuildContext context) {
    final d = widget.draft;
    final included = d.plan.toSet();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(loc('الأراضي والترتيب'),
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
        Text(loc('الأعلى يأتي أولاً. أزل العلامة عن الأرض لإخفائها من خطة اليوم.'),
            style: TextStyle(fontSize: 14, color: RC.ink)),
        const SizedBox(height: 8),
        for (var i = 0; i < _order.length; i++)
          Builder(builder: (context) {
            final land = landById(_order[i]);
            final on = included.contains(land.id);
            return RCard(
              key: ValueKey(land.id),
              color: on ? Colors.white : Colors.white.withAlpha(150),
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              child: Row(
                children: [
                  Checkbox(
                    value: on,
                    onChanged: (v) => _toggle(land.id, v ?? false),
                  ),
                  Icon(land.icon, color: land.color),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(land.title,
                        style: TextStyle(
                          fontSize: 17,
                          fontWeight: FontWeight.bold,
                          color: on ? RC.ink : RC.ink.withAlpha(120),
                        )),
                  ),
                  IconButton(
                    tooltip: loc('أعلى'),
                    onPressed: i == 0 ? null : () => _move(i, -1),
                    icon: const Icon(Icons.keyboard_arrow_up_rounded),
                  ),
                  IconButton(
                    tooltip: loc('أسفل'),
                    onPressed: i == _order.length - 1 ? null : () => _move(i, 1),
                    icon: const Icon(Icons.keyboard_arrow_down_rounded),
                  ),
                ],
              ),
            );
          }),
        const SizedBox(height: 16),
        Text(loc('أنشطة مغامرة اليوم'),
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
        const SizedBox(height: 6),
        SegmentedButton<int>(
          segments: [for (var n = 2; n <= 5; n++) ButtonSegment(value: n, label: Text('$n'))],
          selected: {d.dailyCount},
          onSelectionChanged: (s) {
            d.dailyCount = s.first;
            widget.onChanged();
            setState(() {});
          },
        ),
        Text(tr2('كل نشاط يستغرق نحو ${minutesFor(d.age)} دقائق لهذا العمر.', 'Each activity takes about ${minutesFor(d.age)} minutes at this age.'),
            style: const TextStyle(fontSize: 14, color: RC.ink)),
        const SizedBox(height: 16),
        Text(loc('مستوى الصعوبة'),
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
        const SizedBox(height: 6),
        SegmentedButton<int>(
          segments: [
            ButtonSegment(value: -1, label: Text(loc('أسهل'))),
            ButtonSegment(value: 0, label: Text(loc('عادي'))),
            ButtonSegment(value: 1, label: Text(loc('أصعب'))),
          ],
          selected: {d.bias},
          onSelectionChanged: (s) {
            d.bias = s.first;
            widget.onChanged();
            setState(() {});
          },
        ),
      ],
    );
  }
}

/// Parent area: the children on this device, with edit, plan and delete.
class ChildrenScreen extends StatelessWidget {
  const ChildrenScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: JourneyStore.instance,
      builder: (context, _) {
        final store = JourneyStore.instance;
        return Scaffold(
          appBar: RAppBar(title: Text(loc('الأطفال'))),
          floatingActionButton: FloatingActionButton.extended(
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => const OnboardingFlow()),
            ),
            icon: const Icon(Icons.person_add_alt_1_rounded),
            label: Text(loc('إضافة طفل'), style: TextStyle(fontSize: 18)),
          ),
          body: store.profiles.isEmpty
              ? Center(child: Text(loc('لا يوجد أطفال بعد'), style: TextStyle(fontSize: 20)))
              : CenteredList(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 96),
                  children: [
                    for (final c in store.profiles)
                      Card(
                        child: ListTile(
                          leading: ChildAvatar(child: c, size: 44),
                          title: Text(c.nickname,
                              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                          subtitle: Text(tr2('العمر ${c.age} · ${store.progressOf(c.id).totalStars} نجمة', 'Age ${c.age} · ${store.progressOf(c.id).totalStars} stars')),
                          trailing: const Icon(Icons.edit_rounded),
                          onTap: () => Navigator.push(
                            context,
                            MaterialPageRoute(builder: (_) => ChildEditScreen(child: c)),
                          ),
                        ),
                      ),
                  ],
                ),
        );
      },
    );
  }
}

/// Edit one child's details and plan, or delete the profile with its progress.
class ChildEditScreen extends StatefulWidget {
  final ChildProfile child;
  const ChildEditScreen({super.key, required this.child});

  @override
  State<ChildEditScreen> createState() => _ChildEditScreenState();
}

class _ChildEditScreenState extends State<ChildEditScreen> {
  late final ProfileDraft _draft = ProfileDraft.from(widget.child);
  String? _error;

  Future<void> _save() async {
    if (_draft.nickname.trim().isEmpty) {
      setState(() => _error = loc('اكتب اسماً أو لقباً للطفل'));
      return;
    }
    await JourneyStore.instance
        .updateProfile(_draft.toProfile(widget.child.id, accessory: widget.child.accessory));
    await _draft.applyPhoto(widget.child.id);
    if (mounted) Navigator.pop(context);
  }

  Future<void> _delete() async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (_) => AlertDialog(
        title: Text(loc('حذف الطفل؟')),
        content: Text(tr2('سيُحذف ملف «${widget.child.nickname}» وكل تقدمه من هذا الجهاز نهائياً.', '“${widget.child.nickname}”\'s profile and all their progress will be deleted from this device permanently.')),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, false), child: Text(loc('إلغاء'))),
          FilledButton(onPressed: () => Navigator.pop(context, true), child: Text(loc('حذف'))),
        ],
      ),
    );
    if (ok != true) return;
    await deleteOneChild(widget.child.id);
    if (mounted) Navigator.pop(context);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: RAppBar(title: Text(widget.child.nickname)),
      body: CenteredList(
        padding: const EdgeInsets.all(16),
        children: [
          BasicsForm(draft: _draft, onChanged: () {}),
          const Divider(height: 32),
          PlanEditor(draft: _draft, onChanged: () {}),
          if (_error != null)
            Padding(
              padding: const EdgeInsets.only(top: 12),
              child: Text(_error!, style: const TextStyle(color: Colors.red, fontSize: 16)),
            ),
          const SizedBox(height: 16),
          FilledButton(onPressed: _save, child: Text(loc('حفظ'))),
          const SizedBox(height: 8),
          TextButton.icon(
            onPressed: _delete,
            icon: const Icon(Icons.delete_outline_rounded),
            label: Text(loc('حذف هذا الطفل وتقدمه')),
          ),
        ],
      ),
    );
  }
}
