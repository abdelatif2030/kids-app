import 'intents.dart';
import 'normalize.dart';

/// Rules for accepting a match. They are written here (not hidden in a model) so a reviewer can read exactly how a decision is made.
///  * a phrase counts only when EVERY word of it is found in what was heard (any order);
///  * a word is found exactly (weight 1.0) or one letter off (weight 0.9), the second only for words longer than 3 letters;
///  * the score of a phrase is the sum of its word weights, the score of an intent is its best phrase;
///  * an intent must reach [kAcceptScore];
///  * the more specific intent wins; at the same specificity the higher score wins; an exact tie between two intents is a MISS (no guessing).
const double kAcceptScore = 0.9;
const double kFuzzyWeight = 0.9;
const int kFuzzyMinLength = 4;

class VoiceMatch {
  final VoiceIntent? intent;
  final double score;

  /// True when two different intents tied (the caller shows the three-card screen).
  final bool tie;
  const VoiceMatch(this.intent, this.score, {this.tie = false});

  bool get matched => intent != null;
  static const miss = VoiceMatch(null, 0);
}

/// Weight with which [word] is found among the heard words (0 = not found).
double _wordWeight(String word, List<String> heard) {
  final base = stripArticle(word);
  var best = 0.0;
  for (final h in heard) {
    if (h == word) return 1.0;
    final hb = stripArticle(h);
    if (hb == base) {
      best = best < 1.0 ? 1.0 : best;
      continue;
    }
    if (word.length >= kFuzzyMinLength && h.length >= kFuzzyMinLength && editDistance(word, h) <= 1) {
      best = best < kFuzzyWeight ? kFuzzyWeight : best;
    } else if (base.length >= kFuzzyMinLength && hb.length >= kFuzzyMinLength && editDistance(base, hb) <= 1) {
      best = best < kFuzzyWeight ? kFuzzyWeight : best;
    }
  }
  return best;
}

double _phraseScore(String phrase, List<String> heard) {
  final words = tokensOf(phrase);
  if (words.isEmpty) return 0;
  var sum = 0.0;
  for (final w in words) {
    final x = _wordWeight(w, heard);
    if (x == 0) return 0;
    sum += x;
  }
  return sum;
}

/// The language codes whose phrases are tried: the app language and Arabic (children mix languages).
List<String> languagesToTry(String lang) => lang == 'ar' ? const ['ar'] : [lang, 'ar'];

/// Finds the intent for [heard] (the words the recognizer returned). The text is not stored anywhere by this function.
VoiceMatch matchIntent(String heard, String lang, {List<VoiceIntent> intents = kVoiceIntents}) {
  final words = tokensOf(heard);
  if (words.isEmpty) return VoiceMatch.miss;
  final langs = languagesToTry(lang);
  final scored = <(VoiceIntent, double)>[];
  for (final intent in intents) {
    var best = 0.0;
    for (final l in langs) {
      for (final p in intent.phrases[l] ?? const <String>[]) {
        final s = _phraseScore(p, words);
        if (s > best) best = s;
      }
    }
    if (best >= kAcceptScore) scored.add((intent, best));
  }
  if (scored.isEmpty) return VoiceMatch.miss;
  scored.sort((a, b) {
    final bySpec = b.$1.specificity.compareTo(a.$1.specificity);
    return bySpec != 0 ? bySpec : b.$2.compareTo(a.$2);
  });
  final top = scored.first;
  if (scored.length > 1) {
    final next = scored[1];
    if (next.$1.specificity == top.$1.specificity && (next.$2 - top.$2).abs() < 1e-9) return VoiceMatch(null, top.$2, tie: true);
  }
  return VoiceMatch(top.$1, top.$2);
}
