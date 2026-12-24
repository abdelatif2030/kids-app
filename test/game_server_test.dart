import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/games/web_games/game_server.dart';
import 'package:kids_app/games/web_games/web_game.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  Future<(int, List<int>, HttpHeaders)> get(Uri url, {String? range, String method = 'GET'}) async {
    final client = HttpClient();
    try {
      final request = await client.openUrl(method, url);
      if (range != null) request.headers.set(HttpHeaders.rangeHeader, range);
      final response = await request.close();
      final body = <int>[];
      await for (final chunk in response) {
        body.addAll(chunk);
      }
      return (response.statusCode, body, response.headers);
    } finally {
      client.close(force: true);
    }
  }

  // the test binding answers every HTTP request itself; these tests talk to the real local server
  setUp(() => HttpOverrides.global = null);

  test('serves a game page, its script, pictures and the shared buttons from this device only', () async {
    final base = (await GameServer.ensure())!;
    expect(base.host, '127.0.0.1');
    final game = kWebGames.first;
    final page = await get(GameServer.urlFor(base, game.page));
    expect(page.$1, 200);
    expect(page.$3.contentType!.mimeType, 'text/html');
    expect(String.fromCharCodes(page.$2), contains('game.js'));
    for (final key in [game.bundle, 'assets/games/shared_controls.js', 'assets/ui/kit/back.webp']) {
      final r = await get(GameServer.urlFor(base, key));
      expect(r.$1, 200, reason: key);
      expect(r.$2, isNotEmpty, reason: key);
    }
  });

  test('answers part requests (the iPhone media player needs them)', () async {
    final base = (await GameServer.ensure())!;
    final url = GameServer.urlFor(base, 'assets/ui/kit/back.webp');
    final whole = (await get(url)).$2;
    final part = await get(url, range: 'bytes=2-5');
    expect(part.$1, HttpStatus.partialContent);
    expect(part.$2, whole.sublist(2, 6));
    expect(part.$3.value(HttpHeaders.contentRangeHeader), 'bytes 2-5/${whole.length}');
    expect((await get(url, range: 'bytes=-4')).$2, whole.sublist(whole.length - 4));
    expect((await get(url, range: 'bytes=${whole.length}-')).$1, HttpStatus.requestedRangeNotSatisfiable);
  });

  test('refuses everything else: other folders, climbing out, a wrong key, other methods', () async {
    final base = (await GameServer.ensure())!;
    for (final url in [
      GameServer.urlFor(base, 'assets/videos.json'),
      GameServer.urlFor(base, 'assets/games/%2e%2e/videos.json'),
      base.replace(path: '/wrong/assets/games/shared_controls.js'),
      GameServer.urlFor(base, 'assets/games/no_such_file.js'),
    ]) {
      expect((await get(url)).$1, HttpStatus.notFound, reason: '$url');
    }
    expect((await get(GameServer.urlFor(base, 'assets/ui/kit/back.webp'), method: 'POST')).$1, HttpStatus.notFound);
  });

  test('gives the same address again while it is listening', () async {
    expect(await GameServer.ensure(), await GameServer.ensure());
  });
}
