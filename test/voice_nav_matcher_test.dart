import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/voice_nav/intents.dart';
import 'package:kids_app/voice_nav/matcher.dart';
import 'package:kids_app/voice_nav/normalize.dart';

void main() {
  group('normalize', () {
    test('diacritics, tatweel, alef/ya/ta marbuta, digits', () {
      expect(normalizeText('عَايِز أَلْعَب'), 'عايز العب');
      expect(normalizeText('إنجليزي'), 'انجليزي');
      expect(normalizeText('آدم'), 'ادم');
      expect(normalizeText('مَدرَسَة'), 'مدرسه');
      expect(normalizeText('موسى'), 'موسي');
      expect(normalizeText('كـــرتون'), 'كرتون');
      expect(normalizeText('٣ ۴'), '3 4');
    });
    test('latin: lower case, punctuation, accents', () {
      expect(normalizeText('Let\'s PLAY!'), 'let s play');
      expect(normalizeText('Für Mädchen, bitte.'), 'fur madchen bitte');
      expect(normalizeText('Français'), 'francais');
    });
    test('definite article is stripped only in the second pass', () {
      expect(normalizeText('الألعاب'), 'الالعاب');
      expect(stripArticle('الالعاب'), 'العاب');
      expect(stripArticle('الام'), 'الام'); // four letters or fewer: kept
    });
    test('edit distance', () {
      expect(editDistance('kitten', 'sitten'), 1);
      expect(editDistance('abc', 'abc'), 0);
      expect(editDistance('abc', 'xyz'), 3);
    });
  });

  group('matcher', () {
    test('every phrase of every intent finds its own intent (all languages)', () {
      final failures = <String>[];
      for (final i in kVoiceIntents) {
        for (final e in i.phrases.entries) {
          for (final p in e.value) {
            final m = matchIntent(p, e.key);
            if (m.intent?.id != i.id) failures.add('${e.key} "$p" -> ${m.intent?.id} (wanted ${i.id}, tie=${m.tie})');
          }
        }
      }
      expect(failures, isEmpty, reason: failures.join('\n'));
    });

    test('sentences around the command', () {
      expect(matchIntent('عايز ألعب سباق', 'ar').intent?.id, 'race');
      expect(matchIntent('عايز أرسم يا ماما', 'ar').intent?.id, 'draw');
      expect(matchIntent('احكيلي حدوتة', 'ar').intent?.id, 'stories');
      expect(matchIntent('I want to play racing', 'en').intent?.id, 'race');
      expect(matchIntent('Ich will Zeichentrick sehen', 'de').intent?.id, 'cartoons');
      expect(matchIntent('je veux dessiner', 'fr').intent?.id, 'draw');
      expect(matchIntent('voglio giocare', 'it').intent?.id, 'games');
    });

    test('children mix languages: Arabic is accepted in every interface language', () {
      expect(matchIntent('عايز أرسم', 'en').intent?.id, 'draw');
      expect(matchIntent('كرتون', 'de').intent?.id, 'cartoons');
    });

    test('a named game beats its section and the generic words', () {
      expect(matchIntent('عايز ألعب سباق الدراجات', 'ar').intent?.id, 'game_moto_race');
      expect(matchIntent('motorbike race', 'en').intent?.id, 'game_moto_race');
      expect(matchIntent('ألعاب تعليمية', 'ar').intent?.id, 'learn_games');
    });

    test('one letter off is accepted, far words are rejected', () {
      expect(matchIntent('كرتوون', 'ar').intent?.id, 'cartoons'); // one extra letter
      expect(matchIntent('racng', 'en').intent?.id, 'race');
      expect(matchIntent('كرسي', 'ar').matched, false);
      expect(matchIntent('banana sandwich', 'en').matched, false);
      expect(matchIntent('', 'ar').matched, false);
      expect(matchIntent('   ', 'en').matched, false);
    });

    test('short words are never fuzzy (3 letters or fewer)', () {
      expect(matchIntent('نطط', 'ar').matched, false);
    });

    test('an exact tie between two intents is a miss, never a guess', () {
      const a = VoiceIntent('a', VoiceTarget(VoiceScreen.home, 'k1'), 1, {'en': ['zebra']});
      const b = VoiceIntent('b', VoiceTarget(VoiceScreen.home, 'k2'), 1, {'en': ['zebra']});
      final m = matchIntent('zebra', 'en', intents: const [a, b]);
      expect(m.matched, false);
      expect(m.tie, true);
    });

    test('table sanity: every intent has Arabic and every language, ids are unique', () {
      final ids = <String>{};
      for (final i in kVoiceIntents) {
        expect(ids.add(i.id), true, reason: 'duplicate ${i.id}');
        for (final l in const ['ar', 'en', 'de', 'fr', 'it']) {
          expect(i.phrases[l], isNotEmpty, reason: '${i.id} has no $l phrases');
        }
      }
      for (final id in kMissChoiceIntentIds) {
        expect(voiceIntentById(id), isNotNull);
      }
    });
  });
}
