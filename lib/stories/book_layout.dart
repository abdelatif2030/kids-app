import 'package:flutter/material.dart';

/// Where the tap areas sit on Muse's nine library pictures (assets/book_stories_ui/): the hub with the eight section islands and
/// one picture per section with its story islands. Every box is the painted title pill of an island, as fractions of the picture
/// (left, top, right, bottom); the tap area is the whole island (the creature above the pill, the book, the pill).
/// Found with tools/book_find_pills.py and checked by eye on the pictures (2026-11-28).
class BookPicture {
  final String asset;

  /// Width / height of the picture file.
  final double aspect;

  /// The island pills, in the order of [ids].
  final List<Rect> pills;

  /// Section numbers (hub) or story ids (a section), one per pill.
  final List<String> ids;

  /// How far the tap area of an island reaches above and below its pill (fractions of the picture's height); the pictures whose rows
  /// sit close together need less so that two islands never share a tap area.
  final double up;
  final double down;
  const BookPicture(this.asset, this.aspect, this.pills, this.ids, {this.up = 0.13, this.down = 0.05});
}

const _a = 'assets/book_stories_ui/';

/// The hub: «مكتبة الحكايات», eight islands (sections 1-4 on the top row, 5-8 below).
const BookPicture kBookHub = BookPicture('${_a}hub.webp', 2096 / 1184, [
  Rect.fromLTRB(0.147, 0.486, 0.290, 0.580),
  Rect.fromLTRB(0.332, 0.486, 0.469, 0.580),
  Rect.fromLTRB(0.521, 0.486, 0.653, 0.580),
  Rect.fromLTRB(0.706, 0.490, 0.838, 0.581),
  Rect.fromLTRB(0.158, 0.774, 0.298, 0.868),
  Rect.fromLTRB(0.338, 0.774, 0.477, 0.868),
  Rect.fromLTRB(0.521, 0.777, 0.660, 0.868),
  Rect.fromLTRB(0.697, 0.767, 0.836, 0.868),
], ['1', '2', '3', '4', '5', '6', '7', '8']);

/// One picture per section. The story ids are listed in the order the islands are painted (left to right, row by row).
final Map<int, BookPicture> kBookSections = {
  1: const BookPicture('${_a}s1.webp', 2048 / 1152, [
    Rect.fromLTRB(0.172, 0.372, 0.318, 0.469),
    Rect.fromLTRB(0.422, 0.372, 0.572, 0.462),
    Rect.fromLTRB(0.674, 0.365, 0.816, 0.450),
    Rect.fromLTRB(0.182, 0.562, 0.324, 0.653),
    Rect.fromLTRB(0.422, 0.562, 0.574, 0.653),
    Rect.fromLTRB(0.670, 0.559, 0.812, 0.645),
    Rect.fromLTRB(0.172, 0.788, 0.311, 0.882),
    Rect.fromLTRB(0.414, 0.788, 0.576, 0.882),
    Rect.fromLTRB(0.686, 0.781, 0.826, 0.875),
  ], ['r1_03_yunus', 'r1_02_hoopoe', 'r1_01_ant', 'r1_27_saleh', 'r1_24_dawud', 'r1_04_noah', 'r1_41_hummara', 's01_thirsty_dog', 'r1_29_elephant'], up: 0.065, down: 0.025),
  2: const BookPicture('${_a}s2.webp', 2048 / 1152, [
    Rect.fromLTRB(0.154, 0.281, 0.297, 0.385),
    Rect.fromLTRB(0.418, 0.285, 0.557, 0.389),
    Rect.fromLTRB(0.674, 0.285, 0.814, 0.389),
    Rect.fromLTRB(0.166, 0.521, 0.301, 0.604),
    Rect.fromLTRB(0.420, 0.521, 0.557, 0.611),
    Rect.fromLTRB(0.674, 0.524, 0.814, 0.611),
    Rect.fromLTRB(0.172, 0.781, 0.316, 0.878),
    Rect.fromLTRB(0.420, 0.792, 0.574, 0.882),
    Rect.fromLTRB(0.660, 0.792, 0.811, 0.896),
  ], ['r2_13_yusuf1', 'r2_14_yusuf2', 'r2_15_yusuf3', 'r2_16_yusuf4', 'r2_17_ayyub', 'r2_18_yaqub', 'r2_21_zakariya', 'r2_19_maryam', 'r2_10_musa_baby'], up: 0.085, down: 0.04),
  3: const BookPicture('${_a}s3.webp', 2096 / 1184, [
    Rect.fromLTRB(0.132, 0.486, 0.277, 0.601),
    Rect.fromLTRB(0.321, 0.486, 0.460, 0.598),
    Rect.fromLTRB(0.511, 0.486, 0.662, 0.591),
    Rect.fromLTRB(0.702, 0.486, 0.840, 0.591),
    Rect.fromLTRB(0.198, 0.784, 0.355, 0.878),
    Rect.fromLTRB(0.408, 0.784, 0.574, 0.905),
    Rect.fromLTRB(0.628, 0.784, 0.790, 0.899),
  ], ['r3_22_adam_names', 'r3_23_adam_tawba', 'r3_05_ibrahim_star', 'r3_06_ibrahim_fire', 'r3_07_ibrahim_kaaba', 'r3_08_hajar_zamzam', 'r3_09_fidaa']),
  4: const BookPicture('${_a}s4.webp', 2096 / 1184, [
    Rect.fromLTRB(0.099, 0.520, 0.216, 0.595),
    Rect.fromLTRB(0.263, 0.520, 0.393, 0.595),
    Rect.fromLTRB(0.447, 0.520, 0.555, 0.595),
    Rect.fromLTRB(0.613, 0.520, 0.733, 0.595),
    Rect.fromLTRB(0.790, 0.520, 0.893, 0.595),
    Rect.fromLTRB(0.101, 0.858, 0.212, 0.932),
    Rect.fromLTRB(0.267, 0.858, 0.387, 0.932),
    Rect.fromLTRB(0.441, 0.858, 0.555, 0.932),
    Rect.fromLTRB(0.613, 0.858, 0.729, 0.932),
    Rect.fromLTRB(0.782, 0.858, 0.905, 0.932),
  ], ['r4_11_musa_sea', 'r4_12_musa_shuayb', 'r4_20_maida', 'r4_25_bilqis', 'r4_26_hud', 'r4_35_dhulqarnayn', 'r4_30_ashab_alkahf', 'r4_31_luqman', 'r4_32_two_gardens', 'r4_34_garden']),
  5: const BookPicture('${_a}s5.webp', 2096 / 1184, [
    Rect.fromLTRB(0.147, 0.486, 0.282, 0.598),
    Rect.fromLTRB(0.336, 0.486, 0.466, 0.598),
    Rect.fromLTRB(0.513, 0.486, 0.655, 0.588),
    Rect.fromLTRB(0.708, 0.490, 0.847, 0.578),
    Rect.fromLTRB(0.166, 0.774, 0.305, 0.875),
    Rect.fromLTRB(0.408, 0.767, 0.555, 0.878),
    Rect.fromLTRB(0.681, 0.777, 0.826, 0.878),
  ], ['r5_37_three_in_cave', 'r5_38_thorn', 'r5_39_blind_bald_leper', 'r5_40_forgiver', 'r5_50_cloud', 'r5_52_umm_mihjan', 'r5_49_hasan_husayn'], up: 0.11),
  6: const BookPicture('${_a}s6.webp', 2048 / 1152, [
    Rect.fromLTRB(0.146, 0.483, 0.289, 0.573),
    Rect.fromLTRB(0.336, 0.483, 0.467, 0.573),
    Rect.fromLTRB(0.521, 0.483, 0.660, 0.573),
    Rect.fromLTRB(0.707, 0.486, 0.838, 0.573),
    Rect.fromLTRB(0.156, 0.774, 0.297, 0.865),
    Rect.fromLTRB(0.338, 0.774, 0.475, 0.865),
    Rect.fromLTRB(0.521, 0.774, 0.660, 0.865),
    Rect.fromLTRB(0.697, 0.774, 0.828, 0.865),
  ], ['r6_42_anas', 'r6_43_ibn_abbas', 'r6_44_abubakr', 'r6_45_asma', 'r6_46_uthman', 'r6_47_bilal', 'r6_48_guest', 'r6_51_jabir']),
  7: const BookPicture('${_a}s7.webp', 2048 / 1152, [
    Rect.fromLTRB(0.172, 0.458, 0.334, 0.562),
    Rect.fromLTRB(0.420, 0.472, 0.584, 0.576),
    Rect.fromLTRB(0.670, 0.458, 0.832, 0.562),
    Rect.fromLTRB(0.178, 0.806, 0.342, 0.910),
    Rect.fromLTRB(0.418, 0.799, 0.584, 0.913),
    Rect.fromLTRB(0.668, 0.806, 0.834, 0.910),
  ], ['r7_53_wudu', 'r7_54_prayer', 'r7_55_fasting', 'r7_62_adhkar', 'r7_63_quran', 'r7_64_sadaqa']),
  8: const BookPicture('${_a}s8.webp', 2096 / 1184, [
    Rect.fromLTRB(0.160, 0.480, 0.307, 0.591),
    Rect.fromLTRB(0.422, 0.483, 0.561, 0.605),
    Rect.fromLTRB(0.672, 0.483, 0.813, 0.578),
    Rect.fromLTRB(0.177, 0.777, 0.317, 0.868),
    Rect.fromLTRB(0.414, 0.767, 0.563, 0.882),
    Rect.fromLTRB(0.658, 0.777, 0.813, 0.882),
  ], ['r8_56_basmala', 'r8_57_salam', 'r8_58_honesty', 'r8_59_parents', 'r8_60_nadhafa', 'r8_61_sharing'], up: 0.10),
};

/// The tap area of one island: the pill plus the creature and the book above it and the rim below, kept inside the picture.
({Offset center, double w, double h}) islandSpot(Rect pill, {double up = 0.13, double down = 0.05}) {
  final top = (pill.top - up).clamp(0.0, 1.0);
  final bottom = (pill.bottom + down).clamp(0.0, 1.0);
  final left = (pill.left - 0.012).clamp(0.0, 1.0);
  final right = (pill.right + 0.012).clamp(0.0, 1.0);
  return (center: Offset((left + right) / 2, (top + bottom) / 2), w: right - left, h: bottom - top);
}
