import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../app_info.dart';
import '../design/layout.dart';
import '../design/tokens.dart';
import '../l10n/strings.dart';
import '../design/app_bar.dart';

/// «حقوق المحتوى»: the licences and credits of the third-party content the app ships or streams. Reached only from
/// Parent settings (behind the PIN). Addresses are PLAIN TEXT: nothing here opens anything outside the app.

/// The credit lines of the big dictionary and the translator. The same sources as game_src/learn_games/src/dict/sources.js
/// (docs/DICTIONARY_SOURCES.md). They stay in English: they are the publishers' names and licences.
const List<String> kDictionaryCredits = [
  'Wiktionary contributors (en.wiktionary.org), extracted by Wiktextract / kaikki.org. CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0). Changed: filtered, shortened and re-arranged.',
  'CC-CEDICT, published by MDBG (mdbg.net). CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0). Changed: filtered, shortened and re-arranged.',
  'Example sentences and translations: Tatoeba (tatoeba.org) contributors. CC BY 2.0 FR (creativecommons.org/licenses/by/2.0/fr). Changed: filtered and re-arranged.',
  'Word frequencies: FrequencyWords by Hermit Dave, from OpenSubtitles 2018 (OPUS). CC BY-SA 4.0.',
  'Word filter: List of Dirty, Naughty, Obscene, and Otherwise Bad Words, Shutterstock and contributors. CC BY 4.0.',
  'Sentence translation: Bergamot engine and Mozilla translation models. MPL 2.0 (mozilla.org/MPL/2.0). Includes Marian (MIT), SentencePiece (Apache-2.0), intgemm (MIT), ssplit-cpp, Emscripten runtime (MIT).',
];

const List<String> _fontCredits = [
  'Tajawal. Copyright 2018 Boutros International. SIL Open Font License 1.1.',
];

const List<String> _graphicsCredits = [
  '3D engine: three.js. Copyright 2010-2024 Three.js Authors. MIT License.',
  '3D vehicle models: Car Kit by Kenney (kenney.nl). CC0 1.0.',
  '3D animals, fish and robot: Quaternius (quaternius.com). CC0 1.0.',
  '3D child characters: KayKit Adventurers by Kay Lousberg (kaylousberg.com). CC0 1.0.',
];

const List<String> _voiceCredits = [
  'Some voices and sound effects are computer-generated with ElevenLabs and Google speech tools.',
];

/// One sound of the lesson series that must be credited (assets/credits/sounds.json).
class SoundCredit {
  final String title, author, licence, source, usedIn, changes;
  const SoundCredit({
    required this.title,
    required this.licence,
    this.author = '',
    this.source = '',
    this.usedIn = '',
    this.changes = '',
  });

  /// The credits in [raw] (`{"items": [{...}]}`). A damaged file or an entry without a title or a licence gives
  /// nothing for it, never an error.
  static List<SoundCredit> parse(String raw) {
    try {
      final items = (jsonDecode(raw) as Map<String, dynamic>)['items'] as List<dynamic>;
      final out = <SoundCredit>[];
      for (final e in items) {
        if (e is! Map) continue;
        String s(String k) => e[k] is String ? (e[k] as String).trim() : '';
        if (s('title').isEmpty || s('licence').isEmpty) continue;
        out.add(SoundCredit(
          title: s('title'),
          author: s('author'),
          licence: s('licence'),
          source: s('source'),
          usedIn: s('usedIn'),
          changes: s('changes'),
        ));
      }
      return out;
    } catch (_) {
      return const [];
    }
  }

  String get text => [
        '"$title"${author.isEmpty ? '' : ' by $author'}. $licence.',
        if (source.isNotEmpty) 'Source: $source',
        if (changes.isNotEmpty) 'Changes: $changes',
        if (usedIn.isNotEmpty) 'Used in: $usedIn',
      ].join('\n');
}

const String _threeLicence = '''
The MIT License

Copyright © 2010-2024 Three.js Authors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
''';

bool _licencesAdded = false;

/// Adds the licences Flutter does not know about (it only collects the Dart packages') to its licence page.
void _addOwnLicences() {
  if (_licencesAdded) return;
  _licencesAdded = true;
  LicenseRegistry.addLicense(() async* {
    yield LicenseEntryWithLineBreaks(const ['Tajawal (font)'], await rootBundle.loadString('assets/fonts/Tajawal-OFL.txt'));
    yield const LicenseEntryWithLineBreaks(['three.js'], _threeLicence);
  });
}

class CreditsScreen extends StatefulWidget {
  /// Tests inject their own files; the app reads the bundled ones.
  final AssetBundle? bundle;
  const CreditsScreen({super.key, this.bundle});

  @override
  State<CreditsScreen> createState() => _CreditsScreenState();
}

class _CreditsScreenState extends State<CreditsScreen> {
  List<SoundCredit> _sounds = const [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final raw = await (widget.bundle ?? rootBundle).loadString('assets/credits/sounds.json', cache: false);
      if (!mounted) return;
      setState(() => _sounds = SoundCredit.parse(raw));
    } catch (_) {
      // no file: there is simply nothing to credit
    }
  }

  void _openLicences() {
    _addOwnLicences();
    Navigator.push(
      context,
      // licence texts are English: read them left to right whatever the app's language
      MaterialPageRoute<void>(
        builder: (_) => const Directionality(
          textDirection: TextDirection.ltr,
          child: LicensePage(applicationName: 'Rehlaty', applicationVersion: kAppVersion),
        ),
      ),
    );
  }

  Widget _section(String title, List<String> lines, {String? note, Key? key}) {
    return Card(
      key: key,
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(title, style: DS.heading),
            if (note != null) Padding(padding: const EdgeInsets.only(top: 8), child: Text(note)),
            for (final line in lines)
              Padding(
                padding: const EdgeInsets.only(top: 10),
                child: SelectableText(line, textDirection: TextDirection.ltr, textAlign: TextAlign.left),
              ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: RAppBar(title: Text(tr2('حقوق المحتوى', 'Credits'))),
      body: SafeArea(
        child: CenteredList(
          padding: const EdgeInsets.all(16),
          children: [
            _section(
              tr2('القاموس والمترجم', 'Dictionary and translator'),
              kDictionaryCredits,
              note: tr2(
                'ملفات القاموس الكبير المعدّلة منشورة بنفس الرخصة CC BY-SA 4.0.',
                'The changed files of the big dictionary are published under the same licence, CC BY-SA 4.0.',
              ),
            ),
            _section(tr2('الخط', 'Font'), _fontCredits),
            _section(tr2('الرسوم ثلاثية الأبعاد في الألعاب', '3D graphics in the games'), _graphicsCredits),
            _section(tr2('الأصوات', 'Voices and sounds'), _voiceCredits),
            if (_sounds.isNotEmpty)
              _section(
                tr2('أصوات حلقات الدروس', 'Sounds in the lesson episodes'),
                [for (final s in _sounds) s.text],
                key: const ValueKey('sound_credits'),
              ),
            const SizedBox(height: 4),
            OutlinedButton.icon(
              key: const ValueKey('software_licences'),
              onPressed: _openLicences,
              icon: const Icon(Icons.description_outlined),
              label: Text(tr2('تراخيص البرمجيات', 'Software licences')),
              style: OutlinedButton.styleFrom(minimumSize: const Size.fromHeight(56)),
            ),
          ],
        ),
      ),
    );
  }
}
