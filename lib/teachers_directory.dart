import 'age_scope.dart';
import 'design/tokens.dart';
import 'teachers_redesign.dart';
import 'design/rehlaty_heart.dart';
import 'design/layout.dart';

import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'curriculum.dart';
import 'teachers_market.dart';
import 'teachers_models.dart';
import 'teachers_time.dart';
import 'teachers_widgets.dart';
import 'l10n/strings.dart';
import 'design/app_bar.dart';

String _subjectLabel(String id) => subjectById(id)?.label ?? id;

/// Teachers a parent saved. Kept on this device only (shared_preferences).
class TeacherFavorites {
  static const _key = 'teacher_favorites';

  static Future<Set<String>> load() async {
    final raw = (await SharedPreferences.getInstance()).getString(_key);
    if (raw == null) return {};
    try {
      return {for (final e in jsonDecode(raw) as List<dynamic>) e as String};
    } catch (_) {
      return {};
    }
  }

  static Future<bool> toggle(String uid) async {
    final set = await load();
    final added = set.add(uid);
    if (!added) set.remove(uid);
    await (await SharedPreferences.getInstance()).setString(
      _key,
      jsonEncode(set.toList()),
    );
    return added;
  }
}

/// The two verification badges, shown separately. Nothing is shown for a
/// teacher the owner has not verified: there is no "unverified" label to make
/// it look like a status, and no badge is ever implied by a complete profile.
class VerificationBadges extends StatelessWidget {
  final TeacherProfile teacher;
  const VerificationBadges({super.key, required this.teacher});

  Widget _badge(BuildContext context, String label, String meaning) => Tooltip(
    message: meaning,
    child: ActionChip(
      avatar: const Icon(
        Icons.verified_rounded,
        size: 18,
        color: Color(0xFF2E7D32),
      ),
      label: Text(label),
      visualDensity: VisualDensity.compact,
      onPressed: () => showDialog<void>(
        context: context,
        builder: (_) => AlertDialog(
          title: Text(label),
          content: Text(meaning),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: Text(loc('حسناً')),
            ),
          ],
        ),
      ),
    ),
  );

  @override
  Widget build(BuildContext context) {
    if (!teacher.identityVerified && !teacher.qualificationVerified) {
      return const SizedBox.shrink();
    }
    return Wrap(
      spacing: 6,
      runSpacing: 4,
      children: [
        if (teacher.identityVerified)
          _badge(
            context,
            loc('الهوية تم التحقق منها'),
            loc(kIdentityBadgeMeaning),
          ),
        if (teacher.qualificationVerified)
          _badge(
            context,
            loc('المؤهل تم التحقق منه'),
            loc(kQualificationBadgeMeaning),
          ),
      ],
    );
  }
}

/// One line of facts a parent compares first: price, length, experience, ages.
List<String> teacherFacts(TeacherProfile t) => [
  if (t.priceEgp != null)
    tr2('${t.priceEgp} جنيه للحصة', '${t.priceEgp} EGP per lesson')
  else if (t.priceNote.isNotEmpty)
    t.priceNote,
  if (t.lessonMinutes != null)
    tr2('${t.lessonMinutes} دقيقة', '${t.lessonMinutes} minutes'),
  if (t.experienceYears != null)
    tr2(
      'خبرة ${t.experienceYears} سنوات (يذكرها المدرس)',
      '${t.experienceYears} years of experience (stated by the teacher)',
    ),
  if (t.ageMin != null && t.ageMax != null)
    tr2(
      'من ${t.ageMin} إلى ${t.ageMax} سنوات',
      'Ages ${t.ageMin} to ${t.ageMax}',
    ),
];

/// The directory: search, filters, sort, favourites and comparison.
class TeacherDirectory extends StatefulWidget {
  final List<TeacherProfile> teachers;
  final void Function(TeacherProfile) onOpen;
  final void Function(List<TeacherProfile>) onCompare;

  /// Real review summaries and each teacher's soonest open slot (UTC ms), by teacher uid.
  final Map<String, RatingSummary> ratings;
  final Map<String, int> earliest;
  const TeacherDirectory({
    super.key,
    required this.teachers,
    required this.onOpen,
    required this.onCompare,
    this.ratings = const {},
    this.earliest = const {},
  });

  @override
  State<TeacherDirectory> createState() => _TeacherDirectoryState();
}

class _TeacherDirectoryState extends State<TeacherDirectory> {
  static const pageSize = 10;
  TeacherFilters _filters = TeacherFilters.none;
  TeacherSort _sort = TeacherSort.relevance;
  bool _onlyFavorites = false;
  Set<String> _favorites = {};
  final Set<String> _compare = {};
  int _shown = pageSize;
  final _search = TextEditingController();

  @override
  void initState() {
    super.initState();
    TeacherFavorites.load().then((f) {
      if (mounted) setState(() => _favorites = f);
    });
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  void _apply(TeacherFilters f) => setState(() {
    _filters = f;
    _shown = pageSize;
  });

  Future<void> _openFilters() async {
    final result = await showModalBottomSheet<(TeacherFilters, TeacherSort)>(
      context: context,
      isScrollControlled: true,
      builder: (_) => _FilterSheet(filters: _filters, sort: _sort),
    );
    if (result != null) {
      setState(() => _sort = result.$2);
      _apply(result.$1.copyWith(query: _filters.query));
    }
  }

  @override
  Widget build(BuildContext context) {
    var results = searchTeachers(
      widget.teachers,
      _filters,
      _sort,
      _subjectLabel,
      ratings: widget.ratings,
      earliestStartMs: widget.earliest,
    );
    if (_onlyFavorites) {
      results = [
        for (final t in results)
          if (_favorites.contains(t.uid)) t,
      ];
    }
    final page = results.take(_shown).toList();
    final active =
        _filters.activeCount - (_filters.query.trim().isNotEmpty ? 1 : 0);
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 4),
          child: Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _search,
                  decoration: InputDecoration(
                    hintText: loc('ابحث بالاسم أو المادة أو التخصص'),
                    prefixIcon: const Icon(
                      Icons.search_rounded,
                      color: DS.primary,
                    ),
                    filled: true,
                    fillColor: Colors.white,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(28),
                      borderSide: const BorderSide(color: DS.border),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(28),
                      borderSide: const BorderSide(color: DS.border),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(28),
                      borderSide: const BorderSide(color: DS.primary, width: 2),
                    ),
                    isDense: true,
                  ),
                  onChanged: (v) => _apply(_filters.copyWith(query: v)),
                ),
              ),
              const SizedBox(width: 8),
              Badge(
                isLabelVisible: active > 0,
                label: Text('$active'),
                child: IconButton.filledTonal(
                  tooltip: loc('تصفية وترتيب'),
                  onPressed: _openFilters,
                  icon: const Icon(Icons.tune_rounded),
                ),
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Row(
            children: [
              FilterChip(
                label: Text(loc('❤️ المفضلة فقط')),
                selected: _onlyFavorites,
                onSelected: (v) => setState(() {
                  _onlyFavorites = v;
                  _shown = pageSize;
                }),
              ),
              const Spacer(),
              if (!_filters.isEmpty || _onlyFavorites)
                TextButton.icon(
                  onPressed: () {
                    _search.clear();
                    setState(() => _onlyFavorites = false);
                    _apply(TeacherFilters.none);
                  },
                  icon: const Icon(Icons.filter_alt_off_rounded),
                  label: Text(loc('مسح التصفية')),
                ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 2, 16, 4),
          child: Align(
            alignment: AlignmentDirectional.centerStart,
            child: Text(
              tr2(
                '${results.length} مدرس · الترتيب: ${_sort.label}',
                '${results.length} teachers · Sorted by: ${_sort.label}',
              ),
              style: const TextStyle(fontSize: 13),
            ),
          ),
        ),
        Expanded(
          child: results.isEmpty
              ? _Empty(
                  filtered: !_filters.isEmpty || _onlyFavorites,
                  onReset: () {
                    _search.clear();
                    setState(() => _onlyFavorites = false);
                    _apply(TeacherFilters.none);
                  },
                )
              : CenteredList(
                  padding: const EdgeInsets.fromLTRB(16, 0, 16, 90),
                  children: [
                    if (_filters.isEmpty && !_onlyFavorites) ...[
                      const TeachersHero(),
                      VerifiedTeachersStrip(
                        teachers: widget.teachers,
                        onOpen: widget.onOpen,
                      ),
                    ],
                    SubjectCategories(
                      teachers: widget.teachers,
                      selected: _filters.subject,
                      onSelect: (id) => _apply(
                        TeacherFilters(
                          query: _filters.query,
                          subject: id,
                          childAge: _filters.childAge,
                          language: _filters.language,
                          dialect: _filters.dialect,
                          format: _filters.format,
                          curriculum: _filters.curriculum,
                          maxPrice: _filters.maxPrice,
                          identityVerified: _filters.identityVerified,
                          qualificationVerified: _filters.qualificationVerified,
                        ),
                      ),
                    ),
                    for (final t in page)
                      _TeacherCard(
                        teacher: t,
                        rating: widget.ratings[t.uid],
                        earliestMs: widget.earliest[t.uid],
                        favorite: _favorites.contains(t.uid),
                        comparing: _compare.contains(t.uid),
                        onOpen: () => widget.onOpen(t),
                        onFavorite: () async {
                          await TeacherFavorites.toggle(t.uid);
                          final f = await TeacherFavorites.load();
                          if (mounted) setState(() => _favorites = f);
                        },
                        onCompare: (on) => setState(() {
                          if (on && _compare.length >= 3) {
                            ScaffoldMessenger.of(context)
                              ..hideCurrentSnackBar()
                              ..showSnackBar(
                                SnackBar(
                                  content: Text(
                                    loc('يمكنك مقارنة 3 مدرسين كحد أقصى'),
                                  ),
                                ),
                              );
                            return;
                          }
                          on ? _compare.add(t.uid) : _compare.remove(t.uid);
                        }),
                      ),
                    if (results.length > page.length)
                      Center(
                        child: TextButton(
                          onPressed: () => setState(() => _shown += pageSize),
                          child: Text(
                            tr2(
                              'عرض المزيد (${results.length - page.length})',
                              'Show more (${results.length - page.length})',
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
        ),
        if (_compare.length >= 2)
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: FilledButton.icon(
                onPressed: () => widget.onCompare([
                  for (final t in widget.teachers)
                    if (_compare.contains(t.uid)) t,
                ]),
                icon: const Icon(Icons.compare_arrows_rounded),
                label: Text(
                  tr2(
                    'قارن ${_compare.length} مدرسين',
                    'Compare ${_compare.length} teachers',
                  ),
                ),
              ),
            ),
          ),
      ],
    );
  }
}

class _Empty extends StatelessWidget {
  final bool filtered;
  final VoidCallback onReset;
  const _Empty({required this.filtered, required this.onReset});

  @override
  Widget build(BuildContext context) => Center(
    child: Padding(
      padding: const EdgeInsets.all(32),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const Icon(Icons.search_off_rounded, size: 56),
          const SizedBox(height: 8),
          Text(
            filtered
                ? loc('لا يوجد مدرس يطابق اختياراتك')
                : loc('لا يوجد مدرسون متاحون الآن'),
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 20),
          ),
          if (filtered) ...[
            const SizedBox(height: 4),
            Text(
              loc('المدرس الذي لم يملأ حقلاً لا يظهر عند التصفية به.'),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 12),
            FilledButton(onPressed: onReset, child: Text(loc('مسح التصفية'))),
          ],
        ],
      ),
    ),
  );
}

class _TeacherCard extends StatelessWidget {
  final TeacherProfile teacher;
  final RatingSummary? rating;
  final int? earliestMs;
  final bool favorite;
  final bool comparing;
  final VoidCallback onOpen;
  final VoidCallback onFavorite;
  final void Function(bool) onCompare;
  const _TeacherCard({
    required this.teacher,
    required this.rating,
    required this.earliestMs,
    required this.favorite,
    required this.comparing,
    required this.onOpen,
    required this.onFavorite,
    required this.onCompare,
  });

  @override
  Widget build(BuildContext context) {
    final t = teacher;
    final facts = teacherFacts(t);
    return Card(
      margin: const EdgeInsets.symmetric(vertical: 8),
      elevation: 3,
      shadowColor: const Color(0x336A3BFF),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(26),
        side: const BorderSide(color: DS.border),
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(26),
        onTap: onOpen,
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  TeacherAvatar(photo: t.photoBytes, radius: 32),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          t.name,
                          style: const TextStyle(
                            fontSize: 19,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        if (t.headline.isNotEmpty)
                          Text(
                            t.headline,
                            style: const TextStyle(fontSize: 14),
                          ),
                      ],
                    ),
                  ),
                  IconButton(
                    tooltip: favorite
                        ? loc('إزالة من المفضلة')
                        : loc('حفظ في المفضلة'),
                    onPressed: onFavorite,
                    icon: RehlatyHeart(size: 26, filled: favorite),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              VerificationBadges(teacher: t),
              Wrap(
                spacing: 6,
                runSpacing: 6,
                children: [for (final id in t.subjects) SubjectChip(id: id)],
              ),
              if (facts.isNotEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 6),
                  child: Text(
                    facts.join(' · '),
                    style: const TextStyle(fontSize: 13),
                  ),
                ),
              if (t.languages.isNotEmpty)
                Text(
                  t.languages.join(loc('، ')),
                  style: const TextStyle(fontSize: 13),
                ),
              Text(
                tr2(
                  '${(rating ?? RatingSummary.none).label}'
                      '${earliestMs == null ? '' : ' · أقرب موعد: ${fmtDateTime(DateTime.fromMillisecondsSinceEpoch(earliestMs!))}'}',
                  '${(rating ?? RatingSummary.none).label}${earliestMs == null ? '' : ' · Earliest slot: ${fmtDateTime(DateTime.fromMillisecondsSinceEpoch(earliestMs!))}'}',
                ),
                style: const TextStyle(fontSize: 13),
              ),
              const SizedBox(height: 6),
              Row(
                children: [
                  FilterChip(
                    label: Text(loc('قارن')),
                    selected: comparing,
                    onSelected: onCompare,
                    visualDensity: VisualDensity.compact,
                  ),
                  const Spacer(),
                  FilledButton(
                    key: ValueKey('open_${t.uid}'),
                    onPressed: onOpen,
                    child: Text(tr2('عرض الملف', 'View profile')),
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

class _FilterSheet extends StatefulWidget {
  final TeacherFilters filters;
  final TeacherSort sort;
  const _FilterSheet({required this.filters, required this.sort});

  @override
  State<_FilterSheet> createState() => _FilterSheetState();
}

class _FilterSheetState extends State<_FilterSheet> {
  late TeacherFilters _f = widget.filters;
  late TeacherSort _sort = widget.sort;
  late final _price = TextEditingController(
    text: widget.filters.maxPrice?.toString() ?? '',
  );

  @override
  void dispose() {
    _price.dispose();
    super.dispose();
  }

  Widget _chips<T>(
    String title,
    List<T> options,
    T? selected,
    String Function(T) label,
    void Function(T?) pick,
  ) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Padding(
        padding: const EdgeInsets.only(top: 12, bottom: 4),
        child: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
      ),
      Wrap(
        spacing: 8,
        children: [
          for (final o in options)
            ChoiceChip(
              label: Text(loc(label(o))),
              selected: selected == o,
              onSelected: (on) => setState(() => pick(on ? o : null)),
            ),
        ],
      ),
    ],
  );

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: DraggableScrollableSheet(
        expand: false,
        initialChildSize: 0.9,
        maxChildSize: 0.95,
        builder: (context, controller) => CenteredList(
          controller: controller,
          padding: const EdgeInsets.all(16),
          children: [
            Text(
              loc('تصفية وترتيب'),
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Text(
              loc(
                'تُجمع الاختيارات معاً. المدرس الذي لم يملأ الحقل لا يظهر عند التصفية به.',
              ),
              style: TextStyle(fontSize: 13),
            ),
            _chips<String>(
              loc('المادة'),
              kSubjects.map((s) => s.id).toList(),
              _f.subject,
              _subjectLabel,
              (v) => _f = _f.copyWith(subject: v),
            ),
            _chips<int>(
              loc('عمر الطفل'),
              ageChoices(current: _f.childAge),
              _f.childAge,
              (a) => tr2('$a سنوات', '$a years'),
              (v) => _f = _f.copyWith(childAge: v),
            ),
            _chips<String>(
              loc('اللغة'),
              kTeacherLanguages,
              _f.language,
              (v) => v,
              (v) => _f = _f.copyWith(language: v),
            ),
            _chips<String>(
              loc('اللهجة'),
              kTeacherDialects,
              _f.dialect,
              (v) => v,
              (v) => _f = _f.copyWith(dialect: v),
            ),
            _chips<String>(
              loc('طريقة الحصة'),
              [formatOnline, formatInPerson],
              _f.format,
              formatLabel,
              (v) => _f = _f.copyWith(format: v),
            ),
            _chips<String>(
              loc('المنهج'),
              kTeacherCurricula,
              _f.curriculum,
              (v) => v,
              (v) => _f = _f.copyWith(curriculum: v),
            ),
            Padding(
              padding: const EdgeInsets.only(top: 12),
              child: TextField(
                controller: _price,
                keyboardType: TextInputType.number,
                decoration: InputDecoration(
                  labelText: loc('أقصى سعر للحصة (جنيه)'),
                  border: OutlineInputBorder(),
                ),
                onChanged: (v) => _f = _f.copyWith(maxPrice: int.tryParse(v)),
              ),
            ),
            SwitchListTile(
              title: Text(loc('الهوية تم التحقق منها')),
              subtitle: Text(
                loc(kIdentityBadgeMeaning),
                style: TextStyle(fontSize: 12),
              ),
              value: _f.identityVerified,
              onChanged: (v) =>
                  setState(() => _f = _f.copyWith(identityVerified: v)),
            ),
            SwitchListTile(
              title: Text(loc('المؤهل تم التحقق منه')),
              subtitle: Text(
                loc(kQualificationBadgeMeaning),
                style: TextStyle(fontSize: 12),
              ),
              value: _f.qualificationVerified,
              onChanged: (v) =>
                  setState(() => _f = _f.copyWith(qualificationVerified: v)),
            ),
            Padding(
              padding: EdgeInsets.only(top: 8),
              child: Text(
                loc('الترتيب'),
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
            ),
            Wrap(
              spacing: 8,
              children: [
                for (final s in TeacherSort.values)
                  ChoiceChip(
                    label: Text(s.label),
                    selected: _sort == s,
                    onSelected: (_) => setState(() => _sort = s),
                  ),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              loc(
                'لا توجد مواضع مدفوعة. الترتيب الافتراضي حسب اكتمال الملف ثم الاسم. «الأعلى تقييماً» يُحسب من تقييمات أولياء أمور لحصص مكتملة فقط، والمدرس بلا تقييمات يأتي أخيراً.',
              ),
              style: TextStyle(fontSize: 12),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: () => Navigator.pop(context, (
                      TeacherFilters.none,
                      TeacherSort.relevance,
                    )),
                    child: Text(loc('مسح الكل')),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: FilledButton(
                    onPressed: () => Navigator.pop(context, (_f, _sort)),
                    child: Text(loc('عرض النتائج')),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

/// Up to three teachers side by side.
class CompareTeachersScreen extends StatelessWidget {
  final List<TeacherProfile> teachers;
  final Map<String, RatingSummary> ratings;
  const CompareTeachersScreen({
    super.key,
    required this.teachers,
    this.ratings = const {},
  });

  @override
  Widget build(BuildContext context) {
    final rows = <(String, String Function(TeacherProfile))>[
      (
        loc('السعر'),
        (t) => t.priceEgp != null
            ? tr2('${t.priceEgp} جنيه', '${t.priceEgp} EGP')
            : (t.priceNote.isEmpty ? loc('غير محدد') : t.priceNote),
      ),
      (
        loc('مدة الحصة'),
        (t) => t.lessonMinutes == null
            ? loc('غير محددة')
            : tr2('${t.lessonMinutes} دقيقة', '${t.lessonMinutes} minutes'),
      ),
      (
        loc('الخبرة (يذكرها المدرس)'),
        (t) => t.experienceYears == null
            ? loc('غير محددة')
            : tr2('${t.experienceYears} سنوات', '${t.experienceYears} years'),
      ),
      (
        loc('الفئة العمرية'),
        (t) => t.ageMin == null || t.ageMax == null
            ? loc('غير محددة')
            : '${t.ageMin}–${t.ageMax}',
      ),
      (loc('المواد'), (t) => t.subjects.map(_subjectLabel).join(loc('، '))),
      (
        loc('التخصصات'),
        (t) => t.specialties.isEmpty ? '—' : t.specialties.join(loc('، ')),
      ),
      (
        loc('طريقة الحصة'),
        (t) => t.formats.isEmpty
            ? loc('غير محددة')
            : t.formats.map(formatLabel).join(loc('، ')),
      ),
      (
        loc('نوع الحصة'),
        (t) => t.classTypes.isEmpty
            ? loc('غير محدد')
            : t.classTypes.map(classTypeLabel).join(loc('، ')),
      ),
      (loc('اللغات'), (t) => t.languages.join(loc('، '))),
      (
        loc('اللهجة'),
        (t) => t.dialects.isEmpty ? '—' : t.dialects.join(loc('، ')),
      ),
      (
        loc('أسلوب التدريس'),
        (t) => t.styles.isEmpty ? '—' : t.styles.join(loc('، ')),
      ),
      (
        loc('الهوية'),
        (t) => t.identityVerified
            ? loc('تم التحقق منها')
            : loc('لم يتحقق منها التطبيق'),
      ),
      (
        loc('المؤهل'),
        (t) => t.qualificationVerified
            ? loc('تم التحقق منه')
            : loc('لم يتحقق منه التطبيق'),
      ),
      (
        loc('سياسة الإلغاء'),
        (t) => t.cancellationPolicy.isEmpty
            ? loc('غير محددة')
            : t.cancellationPolicy,
      ),
      (loc('التقييمات'), (t) => (ratings[t.uid] ?? RatingSummary.none).label),
    ];
    return Scaffold(
      appBar: RAppBar(title: Text(loc('مقارنة المدرسين'))),
      body: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Table(
            defaultColumnWidth: const FixedColumnWidth(170),
            border: TableBorder.all(color: Colors.black12),
            children: [
              TableRow(
                decoration: BoxDecoration(color: Colors.orange.shade50),
                children: [
                  const _Cell('', bold: true),
                  for (final t in teachers) _Cell(t.name, bold: true),
                ],
              ),
              for (final r in rows)
                TableRow(
                  children: [
                    _Cell(r.$1, bold: true),
                    for (final t in teachers) _Cell(r.$2(t)),
                  ],
                ),
            ],
          ),
        ),
      ),
    );
  }
}

class _Cell extends StatelessWidget {
  final String text;
  final bool bold;
  const _Cell(this.text, {this.bold = false});

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.all(10),
    child: Text(
      text,
      style: TextStyle(fontWeight: bold ? FontWeight.bold : FontWeight.normal),
    ),
  );
}
