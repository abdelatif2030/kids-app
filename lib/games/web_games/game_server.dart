import 'dart:io';
import 'dart:math';

import 'package:flutter/services.dart';

/// Hands the bundled game files to the built-in browser view on Android and iOS, from this device only (127.0.0.1,
/// nothing goes to the network).
///
/// Why it exists: a page opened as a file (`file://`) may not use its own pictures in 3D (WebGL), load 3D models or
/// read sound files, so on a phone the games lost their pictures, models and music. Over 127.0.0.1 they behave as they
/// do on the web demo. If the server cannot start, the view falls back to opening the file as before.
class GameServer {
  /// Only the games, their shared button pictures and fonts are ever served.
  static const List<String> _roots = ['assets/games/', 'assets/ui/', 'assets/fonts/'];

  static const int kPreferredPort = 47821;

  static HttpServer? _server;
  static Future<HttpServer?>? _starting;
  static int _port = 0;

  /// A new random path for every app run, so nothing else on the device can guess the address.
  static final String _token = List.generate(16, (_) => Random.secure().nextInt(16).toRadixString(16)).join();

  /// Starts the server (or checks it is still listening: iOS may close sockets while the app is in the background) and
  /// returns the address the game files are under, or null when a local server is not possible.
  static Future<Uri?> ensure() async {
    var server = _server;
    if (server != null && !await _alive(server.port)) {
      await server.close(force: true);
      _server = null;
    }
    server = _server ?? await (_starting ??= _bind());
    _starting = null;
    if (server == null) return null;
    return Uri(scheme: 'http', host: InternetAddress.loopbackIPv4.address, port: server.port, path: '/$_token/');
  }

  /// The address of one bundled file, e.g. `assets/games/moto_race/index.html`.
  static Uri urlFor(Uri base, String assetKey) => base.replace(path: '${base.path}$assetKey');

  static Future<bool> _alive(int port) async {
    try {
      final socket = await Socket.connect(InternetAddress.loopbackIPv4, port, timeout: const Duration(milliseconds: 500));
      socket.destroy();
      return true;
    } catch (_) {
      return false;
    }
  }

  static Future<HttpServer?> _bind() async {
    // The same port as before when possible, so a page that is already open keeps finding its files. A fixed first choice
    // keeps the page's address the same between app runs, so what the web view has downloaded and cached (the offline
    // translator, up to 100 MB a language) is not downloaded again. Any free port when that one is taken.
    for (final port in {if (_port != 0) _port, kPreferredPort, 0}) {
      try {
        final server = await HttpServer.bind(InternetAddress.loopbackIPv4, port);
        server.listen(_handle, onError: (_) {});
        _port = server.port;
        return _server = server;
      } catch (_) {
        // try the next one
      }
    }
    return null;
  }

  /// The asset key a request path points to, or null when it may not be served.
  static String? assetKeyFor(List<String> segments) {
    if (segments.length < 2 || segments.first != _token) return null;
    final parts = segments.sublist(1);
    if (parts.any((p) => p.isEmpty || p == '.' || p == '..' || p.contains('/') || p.contains('\\'))) return null;
    final key = parts.join('/');
    return _roots.any(key.startsWith) ? key : null;
  }

  static const Map<String, String> _types = {
    'html': 'text/html; charset=utf-8',
    'js': 'text/javascript; charset=utf-8',
    'json': 'application/json; charset=utf-8',
    'css': 'text/css; charset=utf-8',
    'webp': 'image/webp',
    'png': 'image/png',
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'svg': 'image/svg+xml',
    'mp3': 'audio/mpeg',
    'ogg': 'audio/ogg',
    'wav': 'audio/wav',
    'mp4': 'video/mp4',
    'ttf': 'font/ttf',
    'glb': 'model/gltf-binary',
  };

  static Future<void> _handle(HttpRequest request) async {
    final response = request.response;
    try {
      final head = request.method == 'HEAD';
      final key = assetKeyFor(request.uri.pathSegments);
      if (key == null || (request.method != 'GET' && !head)) {
        response.statusCode = HttpStatus.notFound;
        return;
      }
      final Uint8List bytes;
      try {
        final data = await rootBundle.load(key);
        bytes = data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes);
      } catch (_) {
        response.statusCode = HttpStatus.notFound;
        return;
      }
      response.headers.set(HttpHeaders.contentTypeHeader, _types[key.split('.').last.toLowerCase()] ?? 'application/octet-stream');
      response.headers.set(HttpHeaders.acceptRangesHeader, 'bytes');
      var start = 0, end = bytes.length; // end is one past the last byte sent
      // the iPhone's media player asks for parts of a sound file and refuses to play without them
      final range = RegExp(r'^bytes=(\d*)-(\d*)$').firstMatch(request.headers.value(HttpHeaders.rangeHeader) ?? '');
      if (range != null && (range[1]!.isNotEmpty || range[2]!.isNotEmpty)) {
        if (range[1]!.isEmpty) {
          start = max(0, bytes.length - int.parse(range[2]!));
        } else {
          start = int.parse(range[1]!);
          if (range[2]!.isNotEmpty) end = min(end, int.parse(range[2]!) + 1);
        }
        if (start >= end) {
          response.statusCode = HttpStatus.requestedRangeNotSatisfiable;
          response.headers.set(HttpHeaders.contentRangeHeader, 'bytes */${bytes.length}');
          return;
        }
        response.statusCode = HttpStatus.partialContent;
        response.headers.set(HttpHeaders.contentRangeHeader, 'bytes $start-${end - 1}/${bytes.length}');
      }
      response.contentLength = end - start;
      if (!head) response.add(Uint8List.sublistView(bytes, start, end));
    } catch (_) {
      // the page went away mid-answer
    } finally {
      try {
        await response.close();
      } catch (_) {}
    }
  }
}
