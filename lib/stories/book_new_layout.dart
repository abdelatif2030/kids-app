import 'package:flutter/material.dart';

/// Where the tap areas sit on Muse's pictures of the new tales (assets/book_stories_ui/), as fractions of the picture (2096 x 1184, all of them).
/// Final pictures (version V4, approved by the owner 2026-11-29). Measured on the pictures and checked against Muse's notes
/// (FROM_MUSE_HUB90_*): every story is a card with its title plate under the scene; the plate's centre is given, the card is the tap area.
const double kNewPictureAspect = 2096 / 1184;
const _ui = 'assets/book_stories_ui/';

typedef Spot = ({Offset center, double w, double h});

Spot _spot(double left, double top, double right, double bottom) => (center: Offset((left + right) / 2, (top + bottom) / 2), w: right - left, h: bottom - top);

/// The round «back» arrow that every one of these pictures paints in its top corner.
const Spot kNewBackSpot = (center: Offset(0.0625, 0.085), w: 0.115, h: 0.17);

/// The choice picture: the new tales (left island) and the religious stories (right island).
const String kChooseAsset = '${_ui}choose.webp';
final Spot kChooseNew = _spot(0.13, 0.36, 0.50, 0.90);
final Spot kChooseReligious = _spot(0.52, 0.36, 0.88, 0.90);

/// The hub of the new tales: one island for each section (1..8, in the order of the library). The islands of the top row end above the second row.
const String kNewHubAsset = '${_ui}hub90.webp';
final List<Spot> kNewHubSpots = [
  _spot(0.725, 0.26, 0.940, 0.585), // 1 classic
  _spot(0.495, 0.26, 0.685, 0.585), // 2 songs
  _spot(0.315, 0.26, 0.485, 0.585), // 3 comedy
  _spot(0.125, 0.26, 0.305, 0.585), // 4 adventures
  _spot(0.685, 0.600, 0.850, 0.930), // 5 the lion Sultan
  _spot(0.495, 0.600, 0.675, 0.930), // 6 values
  _spot(0.335, 0.600, 0.485, 0.930), // 7 bedtime
  _spot(0.135, 0.600, 0.325, 0.930), // 8 science
];

class NewRow {
  final double y; // the centre of the title plates of this row
  final List<double> xs; // centres of the plates, in reading order (right to left)
  const NewRow(this.y, this.xs);
}

/// One picture of stories: rows of cards.
class NewScreen {
  final String asset;
  final List<NewRow> rows;
  final double cardH; // the height of a card (the plate is near its bottom)
  const NewScreen(this.asset, this.rows, this.cardH);

  int get count => rows.fold<int>(0, (a, r) => a + r.xs.length);

  /// The tap areas of the cards, in reading order.
  List<Spot> get spots {
    final out = <Spot>[];
    for (final r in rows) {
      final dx = r.xs.length > 1 ? (r.xs[0] - r.xs[1]).abs() : 0.30;
      final half = dx * 0.90 / 2;
      for (final x in r.xs) {
        out.add(_spot(x - half, r.y - cardH * 0.81, x + half, r.y + cardH * 0.19));
      }
    }
    return out;
  }
}

const _x4 = [0.862, 0.620, 0.379, 0.137];
const _x5 = [0.887, 0.694, 0.500, 0.306, 0.113];
const _x3 = [0.822, 0.500, 0.177];

/// The pictures of every section (1..8); the first section (classic, 34 stories) is spread over three pictures. The story ids of a picture are the next
/// [NewScreen.count] stories of the section, in the order of the library (= the order Muse's pictures show them).
const Map<int, List<NewScreen>> kNewScreens = {
  1: [
    NewScreen('${_ui}new_classic_1.webp', [NewRow(0.416, _x4), NewRow(0.677, _x4), NewRow(0.938, _x4)], 0.239),
    NewScreen('${_ui}new_classic_2.webp', [NewRow(0.416, _x4), NewRow(0.677, _x4), NewRow(0.938, [0.741, 0.500, 0.259])], 0.239),
    NewScreen('${_ui}new_classic_3.webp', [NewRow(0.416, _x4), NewRow(0.677, _x4), NewRow(0.938, [0.741, 0.500, 0.259])], 0.239),
  ],
  2: [NewScreen('${_ui}new_songs.webp', [NewRow(0.400, _x4), NewRow(0.662, _x4), NewRow(0.924, _x4)], 0.239)],
  3: [NewScreen('${_ui}new_comedy.webp', [NewRow(0.537, _x5), NewRow(0.931, _x5)], 0.36)],
  4: [NewScreen('${_ui}new_adventures.webp', [NewRow(0.400, _x3), NewRow(0.662, _x3), NewRow(0.924, _x3)], 0.239)],
  5: [NewScreen('${_ui}new_sultan.webp', [NewRow(0.537, _x4), NewRow(0.931, _x4)], 0.36)],
  6: [NewScreen('${_ui}new_values.webp', [NewRow(0.537, _x3), NewRow(0.931, _x3)], 0.36)],
  7: [NewScreen('${_ui}new_bedtime.webp', [NewRow(0.537, _x3), NewRow(0.931, _x3)], 0.36)],
  8: [NewScreen('${_ui}new_science.webp', [NewRow(0.740, _x5)], 0.44)],
};
