import 'package:flutter/material.dart';
import '../coloring/coloring_books.dart';
import '../coloring/coloring_screens.dart';
import '../design/picture_stage.dart';

import '../design/motion.dart';
import '../drawing_screen.dart';
import '../journey/models.dart';
import '../journey/repository.dart';
import '../journey/ui/kit.dart';
import '../library/lesson_engine.dart';
import '../library/lesson_runner.dart';
import 'character_creator.dart';
import 'cheer.dart';
import 'creations.dart';
import 'picture_order.dart';
import 'scene_builder.dart';
import 'story_pictures.dart';
import 'studio_cards.dart';
import 'word_builder.dart';
import '../l10n/app_locale.dart';
import '../l10n/strings.dart';
import '../design/app_bar.dart';

/// «استوديو الإبداع»: the owner's picture with seven islands (2026-11-07). Optional, calm making activities. The picture is
/// shown whole; each island is a large invisible button, so what a child sees is exactly the design. Upright screens get
/// [StudioCards]: the same picture cut into large cards.
const String kStudioPicture = 'assets/home/studio_scene.webp';
const double kStudioAspect = 1672 / 941;

class StudioScreen extends StatelessWidget {
  final ChildProfile child;
  const StudioScreen({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final ar = AppLocale.instance.isArabic;
    void open(Widget Function() screen) => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => screen()));
    // the seven islands, from the left of the picture to its right: (id, centre x, Arabic name, English name, page)
    final islands = <(String, double, String, String, Widget Function())>[
      ('gallery', 0.102, 'معرض العائلة', 'Family gallery', () => ChildGalleryScreen(child: child)),
      ('word', 0.236, 'ركّب الكلمة', 'Build the word', () => WordBuilderScreen(child: child)),
      ('order', 0.371, 'ركّب الصور', 'Order the pictures', () => LessonRunnerScreen(child: child, kind: LessonKind.sequence, title: loc('رتّب الخطوات'), studio: true, customBuilder: (done) => PictureOrderView(onFinished: done))),
      ('story', 0.502, 'قصة بالصور', 'Picture story', () => PictureStoryScreen(child: child)),
      ('character', 0.634, 'صمّم شخصية', 'Design a character', () => CharacterCreatorScreen(child: child)),
      ('scene', 0.768, 'ابنِ مشهداً', 'Build a scene', () => SceneBuilderScreen(child: child)),
      ('drawing', 0.903, 'رسم وتلوين', 'Draw and colour', () => DrawingScreen(child: child)),
    ];
    return Scaffold(
      body: SafeArea(
        child: LayoutBuilder(builder: (context, box) {
          // Upright, the wide picture would be a thin band: the same picture is cut into large cards instead.
          if (box.maxHeight > box.maxWidth) {
            // the painted panel of each island (from the left of the picture) and its colour
            const panels = <String, (double, Color)>{
              'gallery': (172, Color(0xFFF7B731)),
              'word': (395, Color(0xFF22C1D6)),
              'order': (618, Color(0xFFF2619C)),
              'story': (840, Color(0xFFF7B731)),
              'character': (1064, Color(0xFFF2619C)),
              'scene': (1287, Color(0xFF2E9BEA)),
              'drawing': (1515, Color(0xFFF59E0B)),
            };
            return StudioCards(
              asset: kStudioPicture,
              onBack: () => Navigator.maybePop(context),
              cards: [
                // drawing first, as in the picture read from the right
                for (final i in islands.reversed)
                  StudioCardData(
                    key: ValueKey('studio_${i.$1}'),
                    label: tr2(i.$3, i.$4),
                    color: panels[i.$1]!.$2,
                    src: Rect.fromLTWH(panels[i.$1]!.$1 - 100, 366, 200, 158),
                    onTap: () => open(i.$5),
                  ),
                StudioCardData(
                  key: const ValueKey('coloring_entry'),
                  label: tr2('كتب التلوين', 'Colouring books'),
                  color: const Color(0xFFFF6F61),
                  picture: kColoringBooks[2].bannerAsset,
                  onTap: () => open(() => ColoringBooksScreen(child: child)),
                ),
              ],
            );
          }
          return PictureStage(
            key: const ValueKey('studio_picture'),
            asset: kStudioPicture,
            aspect: kStudioAspect,
            showLabels: !ar,
            labels: [
              PictureNameLabel(const Offset(0.50, 0.195), 0.21, 0.085, tr2('استوديو الإبداع', 'Creative studio')),
              for (final i in islands) PictureNameLabel(Offset(i.$2, 0.581), 0.125, 0.058, i.$4),
            ],
            // «كتب التلوين»: a pill under the islands (the owner's picture has no eighth island)
            overlays: (w, h) => [Positioned(left: 0, right: 0, bottom: h * 0.02, child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [Flexible(child: ColoringEntryPill(child: child))]))],
            spots: [
              PictureSpot('back', const Offset(0.057, 0.085), 0.085, 0.15, tr2('رجوع', 'Back'), () => Navigator.maybePop(context), radius: 44, key: const ValueKey('studio_back')),
              for (final i in islands) PictureSpot(i.$1, Offset(i.$2, 0.55), 0.125, 0.32, tr2(i.$3, i.$4), () => open(i.$5), radius: 34, key: ValueKey('studio_${i.$1}')),
            ],
          );
        }),
      ),
    );
  }
}

/// A child's own creations. A child can look and keep making; deleting is
/// the parent's job (parent area, behind the PIN).
class ChildGalleryScreen extends StatefulWidget {
  final ChildProfile child;
  const ChildGalleryScreen({super.key, required this.child});

  @override
  State<ChildGalleryScreen> createState() => _ChildGalleryScreenState();
}

class _ChildGalleryScreenState extends State<ChildGalleryScreen> {
  List<Creation>? _items;
  GalleryTab _tab = GalleryTab.all;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final list = await FamilyGallery.forChild(widget.child.id);
    if (mounted) setState(() => _items = list.reversed.toList());
  }

  Future<void> _rename(Creation c) async {
    final text = await showDialog<String>(context: context, builder: (_) => _RenameDialog(initial: c.name ?? ''));
    if (text == null || !mounted) return;
    final ok = await FamilyGallery.rename(c.id, widget.child.id, text);
    if (!mounted) return;
    if (!ok) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(tr2('تعذّر حفظ الاسم', 'Could not save the name'))));
    }
    _load();
  }

  Widget _editor(Creation c) => switch (c.kind) {
        CreationKind.drawing => DrawingScreen(child: widget.child, initial: c),
        CreationKind.scene => SceneBuilderScreen(child: widget.child, initial: c),
        CreationKind.character => CharacterCreatorScreen(child: widget.child, initial: c),
        CreationKind.story => PictureStoryScreen(child: widget.child, initial: c),
        // A saved word opens the word builder on that same word, so the child can build it again.
        CreationKind.word => WordBuilderScreen(child: widget.child, english: c.data['lang'] == 'en', startVocabId: c.data['v'] as String?),
      };

  @override
  Widget build(BuildContext context) {
    final all = _items;
    final items = all == null ? null : inTab(all, _tab);
    return DefaultTabController(
      length: GalleryTab.values.length,
      child: Scaffold(
        appBar: RAppBar(
          backgroundColor: Colors.white.withValues(alpha: 0.92),
          surfaceTintColor: Colors.transparent,
          foregroundColor: RC.ink,
          centerTitle: true,
          title: Text(loc('معرض العائلة'), style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: RC.ink)),
          bottom: TabBar(
            key: const ValueKey('gallery_tabs'),
            isScrollable: true,
            tabAlignment: TabAlignment.center,
            labelColor: const Color(0xFF6D3FD1),
            unselectedLabelColor: RC.ink.withAlpha(150),
            indicatorColor: const Color(0xFF6D3FD1),
            indicatorWeight: 4,
            labelStyle: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
            onTap: (i) => setState(() => _tab = GalleryTab.values[i]),
            tabs: [
              for (final t in GalleryTab.values)
                Tab(key: ValueKey('tab_${t.name}'), height: 72, icon: Icon(_tabIcon(t), size: 30), iconMargin: const EdgeInsets.only(bottom: 2), text: t.label),
            ],
          ),
        ),
        body: StudioBackdrop(
          child: SafeArea(
            child: items == null
                ? const Center(child: CircularProgressIndicator())
                : items.isEmpty
                    ? _empty(all!.isEmpty)
                    : GridView.builder(
                        padding: const EdgeInsets.all(14),
                        gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(maxCrossAxisExtent: 200, mainAxisSpacing: 14, crossAxisSpacing: 14),
                        itemCount: items.length,
                        itemBuilder: (context, i) => Appear(index: i, child: _framed(items[i])),
                      ),
          ),
        ),
      ),
    );
  }

  static IconData _tabIcon(GalleryTab t) => switch (t) {
        GalleryTab.all => Icons.collections_rounded,
        GalleryTab.drawings => Icons.brush_rounded,
        GalleryTab.words => Icons.abc_rounded,
        GalleryTab.stories => Icons.auto_stories_rounded,
      };

  static Color _frame(CreationKind k) => switch (k) {
        CreationKind.drawing => const Color(0xFFF59E0B),
        CreationKind.scene => const Color(0xFF2E9BEA),
        CreationKind.character => const Color(0xFFF2619C),
        CreationKind.story => const Color(0xFF9B6BF2),
        CreationKind.word => const Color(0xFF2E9E5B),
      };

  /// One creation in a picture frame of its own colour.
  Widget _framed(Creation c) => RCard(
        padding: const EdgeInsets.all(5),
        color: _frame(c.kind),
        outline: Colors.white,
        semanticLabel: tr2('${c.name ?? c.kind.label} بتاريخ ${c.day}', '${c.name ?? c.kind.label} on ${c.day}'),
        onTap: () async {
          await Navigator.push(context, MaterialPageRoute(builder: (_) => _editor(c)));
          _load();
        },
        child: Stack(
          children: [
            Positioned.fill(child: ClipRRect(borderRadius: BorderRadius.circular(16), child: CreationThumb(creation: c))),
            PositionedDirectional(
              bottom: 4,
              start: 4,
              end: 4,
              child: Align(
                alignment: AlignmentDirectional.centerStart,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                  decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.92), borderRadius: BorderRadius.circular(12)),
                  child: Text('${c.kind.emoji} ${c.name ?? c.day}', maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w800, color: RC.ink)),
                ),
              ),
            ),
            PositionedDirectional(
              top: 2,
              end: 2,
              child: IconButton(
                tooltip: tr2('غيّر الاسم', 'Rename'),
                iconSize: 20,
                style: IconButton.styleFrom(backgroundColor: Colors.white.withValues(alpha: 0.9), foregroundColor: RC.ink),
                onPressed: () => _rename(c),
                icon: const Icon(Icons.edit_rounded),
              ),
            ),
          ],
        ),
      );

  /// Nothing here yet: a friend, a kind sentence and one button that starts making something.
  Widget _empty(bool nothingAtAll) {
    final text = nothingAtAll
        ? loc('لا توجد أعمال بعد. اصنع رسمة أو مشهداً أو شخصية وستظهر هنا.')
        : switch (_tab) {
            GalleryTab.drawings => tr2('لا توجد رسومات بعد.', 'No drawings yet.'),
            GalleryTab.words => tr2('لا توجد كلمات بعد. ركّب كلمة وستظهر هنا.', 'No words yet. Build a word and it will show up here.'),
            GalleryTab.stories => tr2('لا توجد قصص بعد.', 'No stories yet.'),
            GalleryTab.all => '',
          };
    final (label, icon, page) = switch (_tab) {
      GalleryTab.words => (tr2('ركّب كلمة', 'Build a word'), Icons.abc_rounded, () => WordBuilderScreen(child: widget.child)),
      GalleryTab.stories => (tr2('احكِ قصة', 'Tell a story'), Icons.auto_stories_rounded, () => PictureStoryScreen(child: widget.child)),
      _ => (tr2('هيا نرسم', 'Let us draw'), Icons.brush_rounded, () => DrawingScreen(child: widget.child)),
    };
    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Container(
          padding: const EdgeInsets.all(18),
          constraints: const BoxConstraints(maxWidth: 420),
          decoration: BoxDecoration(color: Colors.white.withValues(alpha: 0.95), borderRadius: BorderRadius.circular(28)),
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            Image.asset('assets/characters/nour.webp', height: 150, fit: BoxFit.contain, excludeFromSemantics: true, errorBuilder: (_, _, _) => const Icon(Icons.collections_rounded, size: 72, color: RC.outline)),
            const SizedBox(height: 10),
            Text(text, key: const ValueKey('gallery_empty'), textAlign: TextAlign.center, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: RC.ink)),
            const SizedBox(height: 14),
            StudioButton(
              key: const ValueKey('gallery_make'),
              icon: icon,
              label: label,
              color: const Color(0xFF2E9E5B),
              onPressed: () async {
                await Navigator.push(context, MaterialPageRoute<void>(builder: (_) => page()));
                _load();
              },
            ),
          ]),
        ),
      ),
    );
  }
}

/// Parent area: see everything that was made and delete it (one item, all of
/// one child's, or everything). Nothing here is ever sent anywhere.
class ParentGalleryScreen extends StatefulWidget {
  const ParentGalleryScreen({super.key});

  @override
  State<ParentGalleryScreen> createState() => _ParentGalleryScreenState();
}

class _ParentGalleryScreenState extends State<ParentGalleryScreen> {
  List<Creation>? _items;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final list = await FamilyGallery.all();
    if (mounted) setState(() => _items = list.reversed.toList());
  }

  Future<bool> _confirm(String text) async =>
      await showDialog<bool>(
        context: context,
        builder: (context) => AlertDialog(
          title: Text(loc('تأكيد الحذف')),
          content: Text(text),
          actions: [
            TextButton(onPressed: () => Navigator.pop(context, false), child: Text(loc('إلغاء'))),
            FilledButton(onPressed: () => Navigator.pop(context, true), child: Text(loc('حذف'))),
          ],
        ),
      ) ??
      false;

  @override
  Widget build(BuildContext context) {
    final items = _items;
    String name(String id) => JourneyStore.instance.profileById(id)?.nickname ?? loc('طفل محذوف');
    return Scaffold(
      appBar: RAppBar(
        title: Text(loc('معرض العائلة')),
        actions: [
          if (items != null && items.isNotEmpty)
            IconButton(
              tooltip: loc('حذف كل الأعمال'),
              icon: const Icon(Icons.delete_sweep_rounded),
              onPressed: () async {
                if (await _confirm(loc('حذف كل الأعمال لكل الأطفال نهائياً؟'))) {
                  await FamilyGallery.deleteEverything();
                  _load();
                }
              },
            ),
        ],
      ),
      body: items == null
          ? const Center(child: CircularProgressIndicator())
          : items.isEmpty
              ? Center(child: Padding(padding: EdgeInsets.all(24), child: Text(loc('المعرض فارغ.'))))
              : ListView(
                  padding: const EdgeInsets.all(12),
                  children: [
                    Padding(
                      padding: EdgeInsets.all(8),
                      child: Text(
                        loc('أعمال أطفالك محفوظة على هذا الجهاز فقط، ولا تُرسل ولا تُنشر. أنت وحدك من يستطيع حذفها.'),
                        style: TextStyle(fontSize: 14),
                      ),
                    ),
                    for (final c in items)
                      Card(
                        child: ListTile(
                          leading: SizedBox(width: 56, height: 56, child: ClipRRect(borderRadius: BorderRadius.circular(8), child: CreationThumb(creation: c))),
                          title: Text('${c.kind.label} · ${name(c.childId)}'),
                          subtitle: Text(c.day),
                          trailing: IconButton(
                            tooltip: loc('حذف'),
                            icon: const Icon(Icons.delete_outline_rounded),
                            onPressed: () async {
                              if (await _confirm(loc('حذف هذا العمل نهائياً؟'))) {
                                await FamilyGallery.delete(c.id);
                                _load();
                              }
                            },
                          ),
                        ),
                      ),
                  ],
                ),
    );
  }
}

class _RenameDialog extends StatefulWidget {
  final String initial;
  const _RenameDialog({required this.initial});

  @override
  State<_RenameDialog> createState() => _RenameDialogState();
}

class _RenameDialogState extends State<_RenameDialog> {
  late final TextEditingController _c = TextEditingController(text: widget.initial);

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
        title: Text(tr2('اسم العمل', 'Name this work')),
        content: TextField(
          controller: _c,
          autofocus: true,
          maxLength: FamilyGallery.maxNameLength,
          decoration: InputDecoration(hintText: tr2('اكتب اسماً قصيراً', 'A short name')),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: Text(tr2('إلغاء', 'Cancel'))),
          FilledButton(onPressed: () => Navigator.pop(context, _c.text), child: Text(tr2('حفظ', 'Save'))),
        ],
      );
}
