import 'dart:typed_data';
import 'dart:ui' as ui;

/// The regions of one colouring page, read from its mask PNG (the book factory's contract): every closed region
/// has its own flat RGB colour, BLACK is a line and never fillable. The region id is that colour as 0xRRGGBB.
/// No flood fill and no gap repair: what the mask says is what a tap fills.
///
/// Built once per page; a fill touches only that region's pixels ([paint]).
class RegionMap {
  final int width, height;

  /// Per pixel: the region slot, or -1 for a line pixel.
  final Int32List _slot;

  /// Slot -> region id (0xRRGGBB).
  final List<int> ids;

  /// Pixel offsets grouped by slot: slot s owns `_pixels[_starts[s] .. _starts[s + 1])`.
  final Int32List _starts;
  final Int32List _pixels;
  final Map<int, int> _slotOfId;

  /// The page background: the region that touches the image border most. It is NOT fillable (the paper stays
  /// white). -1 when the mask has none.
  final int backgroundSlot;

  RegionMap._(this.width, this.height, this._slot, this.ids, this._starts, this._pixels, this._slotOfId, this.backgroundSlot);

  /// Decodes a mask PNG (any mode, read as RGB) and builds the map.
  static Future<RegionMap> decode(Uint8List png) async {
    final codec = await ui.instantiateImageCodec(png);
    final frame = await codec.getNextFrame();
    final image = frame.image;
    try {
      final data = await image.toByteData(format: ui.ImageByteFormat.rawRgba);
      return RegionMap.fromRgba(image.width, image.height, data!.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes));
    } finally {
      image.dispose();
      codec.dispose();
    }
  }

  /// Pure part (no dart:ui): [rgba] is width*height*4 bytes.
  factory RegionMap.fromRgba(int width, int height, Uint8List rgba) {
    final n = width * height;
    assert(rgba.length >= n * 4);
    final slot = Int32List(n);
    final ids = <int>[];
    final slotOfId = <int, int>{};
    final counts = <int>[];
    var lastId = -1, lastSlot = -1;
    for (var p = 0; p < n; p++) {
      final o = p * 4;
      final id = (rgba[o] << 16) | (rgba[o + 1] << 8) | rgba[o + 2];
      if (id == 0) {
        slot[p] = -1;
        continue;
      }
      int s;
      if (id == lastId) {
        s = lastSlot;
      } else {
        s = slotOfId[id] ?? -1;
        if (s < 0) {
          s = ids.length;
          slotOfId[id] = s;
          ids.add(id);
          counts.add(0);
        }
        lastId = id;
        lastSlot = s;
      }
      slot[p] = s;
      counts[s]++;
    }
    final starts = Int32List(ids.length + 1);
    for (var s = 0; s < ids.length; s++) {
      starts[s + 1] = starts[s] + counts[s];
    }
    final fillAt = Int32List.fromList(starts.sublist(0, ids.length));
    final pixels = Int32List(starts[ids.length]);
    for (var p = 0; p < n; p++) {
      final s = slot[p];
      if (s >= 0) pixels[fillAt[s]++] = p;
    }
    // background = the region with most pixels on the image border
    final border = List<int>.filled(ids.length, 0);
    void edge(int p) {
      final s = slot[p];
      if (s >= 0) border[s]++;
    }
    for (var x = 0; x < width; x++) {
      edge(x);
      edge((height - 1) * width + x);
    }
    for (var y = 1; y < height - 1; y++) {
      edge(y * width);
      edge(y * width + width - 1);
    }
    var bg = -1, best = 0;
    for (var s = 0; s < ids.length; s++) {
      if (border[s] > best) {
        best = border[s];
        bg = s;
      }
    }
    return RegionMap._(width, height, slot, ids, starts, pixels, slotOfId, bg);
  }

  /// Number of regions, the background included, lines excluded.
  int get regionCount => ids.length;

  /// Region ids a child can fill (everything but the background).
  List<int> get fillableIds => [
        for (var s = 0; s < ids.length; s++)
          if (s != backgroundSlot) ids[s],
      ];

  int? get backgroundId => backgroundSlot < 0 ? null : ids[backgroundSlot];

  bool isFillable(int id) {
    final s = _slotOfId[id];
    return s != null && s != backgroundSlot;
  }

  int pixelCount(int id) {
    final s = _slotOfId[id];
    return s == null ? 0 : _starts[s + 1] - _starts[s];
  }

  /// The region id under page pixel ([x], [y]); null for a line pixel or outside the page. May be the background.
  int? regionIdAt(int x, int y) {
    if (x < 0 || y < 0 || x >= width || y >= height) return null;
    final s = _slot[y * width + x];
    return s < 0 ? null : ids[s];
  }

  /// The fillable region a tap at ([x], [y]) means. On a line pixel it looks a few pixels around ([snap]) so a
  /// small finger does not miss a thin region; the background never counts. Null when nothing fillable is there.
  int? fillableAt(int x, int y, {int snap = 0}) {
    final direct = regionIdAt(x, y);
    if (direct != null) return isFillable(direct) ? direct : null;
    for (var r = 1; r <= snap; r++) {
      int? found;
      var bestD = 1 << 30;
      for (var dy = -r; dy <= r; dy++) {
        for (var dx = -r; dx <= r; dx++) {
          if (dx.abs() != r && dy.abs() != r) continue; // only the ring
          final id = regionIdAt(x + dx, y + dy);
          if (id == null || !isFillable(id)) continue;
          final d = dx * dx + dy * dy;
          if (d < bestD) {
            bestD = d;
            found = id;
          }
        }
      }
      if (found != null) return found;
    }
    return null;
  }

  /// Writes [argb] (or transparent when null) into [rgba] for exactly this region's pixels.
  void paint(Uint8List rgba, int id, int? argb) {
    final s = _slotOfId[id];
    if (s == null) return;
    final r = argb == null ? 0 : (argb >> 16) & 0xFF;
    final g = argb == null ? 0 : (argb >> 8) & 0xFF;
    final b = argb == null ? 0 : argb & 0xFF;
    final a = argb == null ? 0 : 0xFF;
    for (var i = _starts[s]; i < _starts[s + 1]; i++) {
      final o = _pixels[i] * 4;
      rgba[o] = r;
      rgba[o + 1] = g;
      rgba[o + 2] = b;
      rgba[o + 3] = a;
    }
  }
}

/// A small RGBA picture of the fills for a page, sampled straight from the mask pixels (no region map needed):
/// used for the page-grid thumbnails so they stay cheap. [fills] maps region id -> 0xAARRGGBB.
Uint8List sampleFillThumbnail({required int maskWidth, required int maskHeight, required Uint8List maskRgba, required Map<int, int> fills, required int thumbWidth, required int thumbHeight}) {
  final out = Uint8List(thumbWidth * thumbHeight * 4);
  for (var ty = 0; ty < thumbHeight; ty++) {
    final y = ((ty + 0.5) * maskHeight / thumbHeight).floor().clamp(0, maskHeight - 1);
    for (var tx = 0; tx < thumbWidth; tx++) {
      final x = ((tx + 0.5) * maskWidth / thumbWidth).floor().clamp(0, maskWidth - 1);
      final o = (y * maskWidth + x) * 4;
      final id = (maskRgba[o] << 16) | (maskRgba[o + 1] << 8) | maskRgba[o + 2];
      final c = id == 0 ? null : fills[id];
      if (c == null) continue;
      final t = (ty * thumbWidth + tx) * 4;
      out[t] = (c >> 16) & 0xFF;
      out[t + 1] = (c >> 8) & 0xFF;
      out[t + 2] = c & 0xFF;
      out[t + 3] = 0xFF;
    }
  }
  return out;
}
