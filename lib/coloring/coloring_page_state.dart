import 'dart:convert';

/// The fills of one colouring page: region id (the mask colour, 0xRRGGBB) -> display colour (0xFFRRGGBB).
/// Kept apart from the free-drawing stroke model on purpose. Undo is in memory only (a new session starts clean).
class ColoringPageState {
  final Map<int, int> _fills = {};
  final List<(int region, int? previous)> _undo = [];

  ColoringPageState();

  /// True once every fillable region of the page has a colour (set by the controller, which knows the regions).
  bool done = false;

  Map<int, int> get fills => Map.unmodifiable(_fills);
  bool get isEmpty => _fills.isEmpty;
  int get fillCount => _fills.length;
  bool get canUndo => _undo.isNotEmpty;
  int? colorOf(int region) => _fills[region];

  /// Fills [region] with [color]. False (and no undo step) when it already has that colour.
  bool fill(int region, int color) {
    final old = _fills[region];
    if (old == color) return false;
    _undo.add((region, old));
    _fills[region] = color;
    return true;
  }

  /// Undoes the last fill. Returns the region that changed, or null when there is nothing to undo.
  int? undo() {
    if (_undo.isEmpty) return null;
    final (region, previous) = _undo.removeLast();
    if (previous == null) {
      _fills.remove(region);
    } else {
      _fills[region] = previous;
    }
    return region;
  }

  /// Clears the page. Not undoable: the screen asks for confirmation first.
  void reset() {
    _fills.clear();
    _undo.clear();
    done = false;
  }

  String toJson() => jsonEncode({'v': 1, if (done) 'done': true, 'fills': {for (final e in _fills.entries) '${e.key}': e.value}});

  /// Reads stored JSON; anything damaged gives an empty page, a bad single entry is skipped. Never throws.
  factory ColoringPageState.fromJson(String? raw) {
    final s = ColoringPageState();
    if (raw == null) return s;
    try {
      final map = jsonDecode(raw);
      final fills = map is Map ? map['fills'] : null;
      if (map is Map && map['done'] == true) s.done = true;
      if (fills is Map) {
        for (final e in fills.entries) {
          final id = int.tryParse('${e.key}');
          final c = e.value;
          if (id == null || id <= 0 || id > 0xFFFFFF || c is! int || c < 0 || c > 0xFFFFFFFF) continue;
          s._fills[id] = c | 0xFF000000;
        }
      }
    } catch (_) {
      // damaged data: start with an empty page
    }
    return s;
  }
}
