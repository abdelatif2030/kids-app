/// Rule-based text clean-up before matching what the child said (no ML). The same function is applied to the heard words and
/// to every phrase in the intent table, so both sides always compare like with like.
library;

final RegExp _tashkeel = RegExp('[ً-ٰٟـ]'); // harakat, dagger alef, tatweel
final RegExp _notWord = RegExp(r'[^\p{L}\p{N}\s]', unicode: true);
final RegExp _spaces = RegExp(r'\s+');

const Map<String, String> _fold = {
  'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ى': 'ي', 'ة': 'ه',
  // Latin accents (German, French, Italian): the recognizer may or may not write them
  'ä': 'a', 'ö': 'o', 'ü': 'u', 'ß': 'ss', 'à': 'a', 'â': 'a', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e', 'î': 'i', 'ï': 'i',
  'ô': 'o', 'ù': 'u', 'û': 'u', 'ç': 'c', 'ì': 'i', 'ò': 'o',
  // Arabic-Indic and Persian digits
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
};

/// Stage 1: no diacritics or tatweel, unified letters and digits, lower case, no punctuation, single spaces.
String normalizeText(String input) {
  var s = input.toLowerCase().replaceAll(_tashkeel, '');
  final b = StringBuffer();
  for (final r in s.runes) {
    final c = String.fromCharCode(r);
    b.write(_fold[c] ?? c);
  }
  s = b.toString().replaceAll(_notWord, ' ').replaceAll(_spaces, ' ').trim();
  return s;
}

/// Stage 2 (second pass of the matcher): drops the Arabic definite article «ال» from a word that is longer than four letters
/// after it, so «الألعاب» and «ألعاب» meet.
String stripArticle(String word) => word.length > 4 && word.startsWith('ال') ? word.substring(2) : word;

/// The words of [input] after stage 1.
List<String> tokensOf(String input) {
  final n = normalizeText(input);
  return n.isEmpty ? const [] : n.split(' ');
}

/// Edit distance (insert, delete, replace), used only for the "one letter off" rule.
int editDistance(String a, String b) {
  if (a == b) return 0;
  if (a.isEmpty) return b.length;
  if (b.isEmpty) return a.length;
  var prev = List<int>.generate(b.length + 1, (i) => i);
  for (var i = 1; i <= a.length; i++) {
    final cur = List<int>.filled(b.length + 1, 0)..[0] = i;
    for (var j = 1; j <= b.length; j++) {
      final cost = a.codeUnitAt(i - 1) == b.codeUnitAt(j - 1) ? 0 : 1;
      cur[j] = [prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost].reduce((x, y) => x < y ? x : y);
    }
    prev = cur;
  }
  return prev[b.length];
}
