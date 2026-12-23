import 'dart:io';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter_test/flutter_test.dart';
import 'package:kids_app/coloring/region_map.dart';

/// Reads a PNG with the engine's own decoder: RGBA pixels, to cross-check the region map independently.
Future<(int, int, Uint8List)> _rgba(String path) async {
  final codec = await ui.instantiateImageCodec(await File(path).readAsBytes());
  final img = (await codec.getNextFrame()).image;
  final data = await img.toByteData(format: ui.ImageByteFormat.rawRgba);
  return (img.width, img.height, data!.buffer.asUint8List());
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  const maskPath = 'test/fixtures/b03_p4_mask.png';
  const artPath = 'test/fixtures/b03_p4_art.png';

  group('the real b03_p4 pair (1630x1630, 59 regions)', () {
    late RegionMap map;
    late Uint8List maskPx, artPx;
    late int w, h;

    setUpAll(() async {
      map = await RegionMap.decode(await File(maskPath).readAsBytes());
      final m = await _rgba(maskPath);
      final a = await _rgba(artPath);
      w = m.$1;
      h = m.$2;
      maskPx = m.$3;
      artPx = a.$3;
    });

    test('size and region count: 59 regions, black is not one of them', () {
      expect((map.width, map.height), (1630, 1630));
      expect(map.regionCount, 59);
      expect(map.ids.contains(0), isFalse);
    });

    test('lookup returns exactly the mask pixel colour; black pixels are lines', () {
      var lines = 0, regions = 0;
      for (var y = 3; y < h; y += 37) {
        for (var x = 5; x < w; x += 41) {
          final o = (y * w + x) * 4;
          final rgb = (maskPx[o] << 16) | (maskPx[o + 1] << 8) | maskPx[o + 2];
          if (rgb == 0) {
            expect(map.regionIdAt(x, y), isNull, reason: 'black at $x,$y is a line');
            expect(map.fillableAt(x, y), isNull);
            lines++;
          } else {
            expect(map.regionIdAt(x, y), rgb, reason: 'region at $x,$y');
            regions++;
          }
        }
      }
      expect(lines, greaterThan(10));
      expect(regions, greaterThan(500));
      expect(map.regionIdAt(-1, 0), isNull);
      expect(map.regionIdAt(w, 0), isNull);
    });

    test('mask black pixels are dark in the art (the two files are a pair)', () {
      var checked = 0, dark = 0;
      for (var y = 0; y < h; y += 13) {
        for (var x = 0; x < w; x += 13) {
          final o = (y * w + x) * 4;
          if (maskPx[o] == 0 && maskPx[o + 1] == 0 && maskPx[o + 2] == 0) {
            checked++;
            if (artPx[o] < 160) dark++;
          }
        }
      }
      expect(checked, greaterThan(100));
      expect(dark / checked, greaterThan(0.9));
    });

    test('the background is the border-touching region and is not fillable; every other region is', () {
      final bg = map.backgroundId!;
      expect(map.isFillable(bg), isFalse);
      expect(map.fillableIds.length, 58);
      expect(map.fillableIds.contains(bg), isFalse);
      expect(map.regionIdAt(0, 0), bg); // a page corner is paper
      expect(map.fillableAt(0, 0), isNull);
      for (final id in map.fillableIds) {
        expect(map.isFillable(id), isTrue);
        expect(map.pixelCount(id), greaterThan(0));
      }
    });

    test('painting a region touches exactly that region\'s pixels and no others', () {
      final id = map.fillableIds[map.fillableIds.length ~/ 2];
      final buf = Uint8List(w * h * 4);
      map.paint(buf, id, 0xFF123456);
      var painted = 0;
      for (var p = 0; p < w * h; p++) {
        final o = p * 4;
        final on = buf[o + 3] != 0;
        final inRegion = map.regionIdAt(p % w, p ~/ w) == id;
        expect(on, inRegion, reason: 'pixel $p');
        if (on) {
          painted++;
          expect((buf[o], buf[o + 1], buf[o + 2]), (0x12, 0x34, 0x56));
        }
      }
      expect(painted, map.pixelCount(id));
      map.paint(buf, id, null); // erase
      expect(buf.every((b) => b == 0), isTrue);
    });

    test('a tap on a thin line snaps to a region next to it, never to the background', () {
      // find a line pixel with a fillable region within 3 px
      int? hx, hy;
      outer:
      for (var y = 100; y < h - 100; y += 7) {
        for (var x = 100; x < w - 100; x += 7) {
          if (map.regionIdAt(x, y) == null && map.fillableAt(x, y, snap: 3) != null) {
            hx = x;
            hy = y;
            break outer;
          }
        }
      }
      expect(hx, isNotNull);
      final snapped = map.fillableAt(hx!, hy!, snap: 3)!;
      expect(map.isFillable(snapped), isTrue);
      expect(map.fillableAt(hx, hy), isNull, reason: 'no snapping without a radius');
    });
  });

  test('sampleFillThumbnail colours only filled regions', () {
    // 4x2 mask: left two pixels region A, then a black pixel, then region B
    final mask = Uint8List.fromList([
      200, 0, 0, 255, 200, 0, 0, 255, 0, 0, 0, 255, 0, 200, 0, 255, //
      200, 0, 0, 255, 200, 0, 0, 255, 0, 0, 0, 255, 0, 200, 0, 255,
    ]);
    final px = sampleFillThumbnail(maskWidth: 4, maskHeight: 2, maskRgba: mask, fills: {0xC80000: 0xFF112233}, thumbWidth: 4, thumbHeight: 2);
    expect(px.sublist(0, 4), [0x11, 0x22, 0x33, 0xFF]);
    expect(px.sublist(8, 12), [0, 0, 0, 0]); // line
    expect(px.sublist(12, 16), [0, 0, 0, 0]); // region B not filled
  });

  test('speed on a real full-size page: building the region map and one fill', () async {
    final bytes = await File('assets/coloring/b17/masks/p12.png').readAsBytes(); // a real page from a shipped book
    final sw = Stopwatch()..start();
    final map = await RegionMap.decode(bytes);
    final build = sw.elapsedMilliseconds;
    expect(map.width * map.height, greaterThan(1000000)); // a full page
    final buf = Uint8List(map.width * map.height * 4);
    final biggest = map.fillableIds.reduce((a, b) => map.pixelCount(a) >= map.pixelCount(b) ? a : b);
    sw
      ..reset()
      ..start();
    map.paint(buf, biggest, 0xFFFF0000);
    final fill = sw.elapsedMicroseconds;
    // ignore: avoid_print
    print('region map for 1240x1754 (${map.regionCount} regions): decode+build $build ms; one fill of the biggest region (${map.pixelCount(biggest)} px): ${(fill / 1000).toStringAsFixed(1)} ms (debug VM)');
    expect(build, lessThan(8000));
    expect(fill, lessThan(500000));
  });
}
