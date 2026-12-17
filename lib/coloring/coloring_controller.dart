import 'dart:async';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import 'coloring_models.dart';
import 'coloring_page_state.dart';
import 'coloring_store.dart';
import 'region_map.dart';

typedef AssetBytesLoader = Future<Uint8List> Function(String asset);

Future<Uint8List> _bundleBytes(String asset) async {
  final d = await rootBundle.load(asset);
  return d.buffer.asUint8List(d.offsetInBytes, d.lengthInBytes);
}

/// One open colouring page: the line art, the region map from the mask, the fills (state) and the fill picture
/// drawn UNDER the line art. Fill state is separate from the free-drawing stroke model.
class ColoringPageController extends ChangeNotifier {
  final String childId;
  final ColoringBook book;
  final String page;
  final AssetBytesLoader _load;

  /// Tests replace where the fills are read from and written to (default: [ColoringStore]).
  final Future<ColoringPageState> Function()? loadState;
  final Future<void> Function(ColoringPageState)? saveState;

  ColoringPageController({required this.childId, required this.book, required this.page, AssetBytesLoader? loader, this.loadState, this.saveState}) : _load = loader ?? _bundleBytes;

  ui.Image? art;
  ui.Image? fillImage;
  RegionMap? map;
  ColoringPageState state = ColoringPageState();
  Object? error;
  bool get loading => art == null && error == null;
  bool get ready => art != null && map != null;

  /// True right after the fill that completed the page (the screen shows a cheer once, then it is read and cleared).
  bool justFinished = false;

  Uint8List? _rgba;
  int _version = 0;
  bool _disposed = false;

  Future<void> load() async {
    try {
      final artBytes = await _load(book.pageAsset(page));
      final maskBytes = await _load(book.maskAsset(page));
      final codec = await ui.instantiateImageCodec(artBytes);
      final frame = await codec.getNextFrame();
      codec.dispose();
      final regionMap = await RegionMap.decode(maskBytes);
      if (regionMap.width != frame.image.width || regionMap.height != frame.image.height) {
        frame.image.dispose();
        throw StateError('mask size differs from the page');
      }
      state = loadState != null ? await loadState!() : await ColoringStore.load(childId, book.id, page);
      if (_disposed) {
        frame.image.dispose();
        return;
      }
      map = regionMap;
      _rgba = Uint8List(regionMap.width * regionMap.height * 4);
      for (final e in state.fills.entries) {
        if (regionMap.isFillable(e.key)) regionMap.paint(_rgba!, e.key, e.value);
      }
      art = frame.image;
      await _refreshFill();
    } catch (e) {
      error = e;
    }
    if (!_disposed) notifyListeners();
  }

  Future<void> _refreshFill() async {
    final m = map, rgba = _rgba;
    if (m == null || rgba == null) return;
    final v = ++_version;
    final c = Completer<ui.Image>();
    ui.decodeImageFromPixels(rgba, m.width, m.height, ui.PixelFormat.rgba8888, c.complete);
    final img = await c.future;
    if (_disposed || v != _version) {
      img.dispose();
      return;
    }
    fillImage?.dispose();
    fillImage = img;
    notifyListeners();
  }

  /// Fills the fillable region under page pixel ([x], [y]) with [color] (0xFFRRGGBB). Returns the region id, or null
  /// when the tap hit a line, the background, or a region that already has that colour.
  Future<int?> fillAt(int x, int y, int color) async {
    final m = map, rgba = _rgba;
    if (m == null || rgba == null) return null;
    final id = m.fillableAt(x, y, snap: _snapFor(m));
    if (id == null) return null;
    if (!state.fill(id, color)) return null;
    m.paint(rgba, id, color);
    final wasDone = state.done;
    state.done = m.fillableIds.every((r) => state.colorOf(r) != null);
    justFinished = state.done && !wasDone;
    await _persist();
    await _refreshFill();
    return id;
  }

  Future<void> undo() async {
    final m = map, rgba = _rgba;
    if (m == null || rgba == null) return;
    final id = state.undo();
    if (id == null) return;
    m.paint(rgba, id, state.colorOf(id));
    state.done = false;
    await _persist();
    await _refreshFill();
  }

  Future<void> reset() async {
    final rgba = _rgba;
    if (rgba == null) return;
    state.reset();
    rgba.fillRange(0, rgba.length, 0);
    await _persist();
    await _refreshFill();
  }

  // a tap on a thin line still means the region next to it: about 0.4% of the page width
  int _snapFor(RegionMap m) => (m.width * 0.004).round().clamp(2, 8);

  Future<void> _persist() => saveState != null ? saveState!(state) : ColoringStore.save(childId, book.id, page, state);

  @override
  void dispose() {
    _disposed = true;
    art?.dispose();
    fillImage?.dispose();
    super.dispose();
  }
}
