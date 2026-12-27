import 'dart:async';

import 'package:flutter/material.dart';

import '../design/focusable_tap.dart';
import '../journey/ui/kit.dart';
import '../l10n/app_locale.dart';
import '../media/audio.dart';
import '../l10n/strings.dart';
import '../library/vocab.dart';
import 'art.dart';

/// The extra group of stickers (the app's two children and friends).
const kFriendsCategory = 'friends';

const _categoryPictures = <String, String>{
  'animals': '🦁',
  'food': '🍎',
  'home': '🪑',
  'transport': '🚌',
  'nature': '🌳',
  'body': '✋',
  'jobs': '👨‍⚕️',
  'actions': '🤸',
  'emotions': '🙂',
  kFriendsCategory: '👦',
};

/// A row of picture buttons to choose a group of words.
class CategoryRow extends StatelessWidget {
  final String selected;
  final ValueChanged<String> onSelected;
  final bool friends;
  const CategoryRow({super.key, required this.selected, required this.onSelected, this.friends = false});

  @override
  Widget build(BuildContext context) {
    final groups = [
      if (friends) (kFriendsCategory, tr2('أصحابي', 'My friends'), '👦'),
      for (final c in kVocabCategories.where((c) => c.id != kEnglishCategory)) (c.id, c.title, c.emoji),
    ];
    return SizedBox(
      height: 60,
      child: ListView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 6),
        children: [
          for (final g in groups)
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 2),
              child: Tooltip(
                message: g.$2,
                child: FocusableTap(
                  key: ValueKey('category_${g.$1}'),
                  radius: 18,
                  semanticLabel: g.$2,
                  onTap: () => onSelected(g.$1),
                  child: Container(
                    width: 56,
                    height: 56,
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      color: selected == g.$1 ? RC.yellow : const Color(0xFFEFE8FF),
                      borderRadius: BorderRadius.circular(18),
                      border: Border.all(color: selected == g.$1 ? const Color(0xFF6D3FD1) : Colors.white, width: 3),
                    ),
                    child: WordPicture(_categoryPictures[g.$1] ?? g.$3, size: 38),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

/// Says a word of the studio in the screen's language (silent where there is no recording of it).
void sayInStudio(String text) => unawaited(AppAudio.say(text, lang: AppLocale.instance.isArabic ? 'ar' : 'en'));

/// A large picture to tap. [name] is its tooltip and spoken label.
class PictureButton extends StatelessWidget {
  final String emoji;
  final String name;
  final double size;
  final VoidCallback onTap;
  const PictureButton({super.key, required this.emoji, required this.name, required this.onTap, this.size = 72});

  @override
  Widget build(BuildContext context) => Tooltip(
        message: name,
        child: FocusableTap(
          radius: 18,
          semanticLabel: name,
          onTap: () {
            sayInStudio(name);
            onTap();
          },
          child: Container(
            width: size,
            height: size,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: const Color(0xFFF3F8FF),
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: const Color(0xFFD5E4FF), width: 2),
            ),
            child: WordPicture(emoji, size: size - 12),
          ),
        ),
      );
}

/// (emoji, name) of every picture in [category] for the pickers.
List<(String, String)> picturesOf(String category, {required bool arabic}) => category == kFriendsCategory
    ? [
        ('👦', arabic ? 'آدم' : 'Adam'),
        ('👧', arabic ? 'نور' : 'Nour'),
        ('🦉', arabic ? 'بومة' : 'owl'),
        ('🎈', arabic ? 'بالونة' : 'balloon'),
        ('🦕', arabic ? 'ديناصور' : 'dinosaur'),
        ('🐬', arabic ? 'دولفين' : 'dolphin'),
        ('🐙', arabic ? 'أخطبوط' : 'octopus'),
        ('🏰', arabic ? 'قلعة' : 'castle'),
        ('🌴', arabic ? 'نخلة' : 'palm tree'),
        ('🚒', arabic ? 'عربية مطافي' : 'fire engine'),
      ]
    : [for (final v in searchVocab(category: category, age: null)) (v.emoji, arabic ? v.ar : (v.en ?? v.ar))];
