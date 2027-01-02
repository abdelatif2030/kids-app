import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

// The web site's security policy (web/_headers) blocks inline scripts: a setting written inside a <script> block works
// in a local preview and silently does nothing on the published site.
void main() {
  test('no game page carries an inline script', () {
    final inline = RegExp(r'<script(?![^>]*\bsrc=)[^>]*>');
    final bad = <String>[
      for (final f in Directory('assets/games').listSync(recursive: true).whereType<File>())
        if (f.path.endsWith('index.html') && inline.hasMatch(f.readAsStringSync())) f.path,
    ];
    expect(bad, isEmpty);
  });
}
