import 'package:flutter/material.dart';

import '../library/vocab.dart';

/// Pictures for the studio from the owner's art that is already in the app (assets/games/art). A creation is still saved
/// as the word's emoji, so old saved scenes and stories open unchanged; here the emoji is only swapped for its picture
/// when it is drawn. A word without a clear picture keeps its emoji.
const _art = <String, String>{
  // animals
  'cat': 'cat', 'dog': 'dog', 'horse': 'horse', 'cow': 'cow', 'sheep': 'sheep', 'duck': 'ex_duck_1', 'chicken': 'f_hen', 'lion': 'lion',
  'elephant': 'elephant', 'giraffe': 'giraffe', 'monkey': 'monkey', 'rabbit': 'rabbit', 'fish': 'clownfish',
  'butterfly': 'butterfly', 'bee': 'bee', 'camel': 'camel', 'bear': 'ex_bear_1', 'fox': 'fox', 'frog': 'frog',
  'turtle': 'turtle', 'bird': 'bird_blue',
  // food
  'apple': 'apple', 'banana': 'banana', 'orange': 'orange', 'grapes': 'grapes', 'strawberry': 'strawberry',
  'watermelon': 'watermelon', 'lemon': 'lemon', 'carrot': 'carrot', 'tomato': 'ex_tomato_1', 'potato': 'ex_potato_1',
  'corn': 'corn', 'cucumber': 'ex_cucumber_1', 'bread': 'ex_bread_1', 'milk': 'ex_milk_1', 'egg': 'ex_boiled_egg',
  // home
  'chair': 'x_chair', 'bed': 'h_bed', 'door': 'x_door', 'clock': 'z_clock', 'book': 'e_book', 'pencil': 'x_pencil',
  'lamp': 'x_lamp', 'key': 'x_key', 'umbrella': 'ex_umbrella_1', 'shoe': 'h_shoes', 'hat': 'x_hat',
  'glasses': 'ex_glasses_1', 'ball': 'ball', 'phone': 'x_phone', 'tv': 'x_television', 'house': 'c_house',
  // transport
  'car': 'car', 'bus': 'bus', 'bike': 'h_bike', 'train': 'c_train', 'plane': 'c_plane', 'ship': 'y_ship',
  'rocket': 'rocket', 'ambulance': 'ambulance', 'truck': 'y_dump_truck',
  // nature
  'sun': 'sun', 'moon': 'ex_moon_1', 'star': 'x_star', 'cloud': 'r_cloud', 'rain': 'ex_rain_1', 'snow': 'ex_snow_1',
  'wind': 'ex_wind_2', 'rainbow': 'r_rainbow', 'tree': 'h_tree', 'flower': 'd_flower', 'mountain': 'z_mountain',
  'sea': 'ex_sea_2',
  // body
  'eye': 'y_eye', 'ear': 'y_ear', 'nose': 'y_nose', 'mouth': 'y_mouth', 'hand': 'y_hand', 'foot': 'y_foot',
  'tooth': 'y_tooth',
  // jobs
  'doctor': 'x_doctor', 'teacher': 'x_teacher', 'police': 'z_police', 'cook': 'z_cook', 'farmer': 'z_farmer',
  'pilot': 'z_pilot', 'firefighter': 'z_firefighter', 'painter': 'z_painter', 'scientist': 'x_scientist',
  // actions and feelings
  'eat': 'z_to_eat', 'drink': 'z_to_drink', 'sleep': 'z_to_sleep', 'run': 'z_to_run', 'write': 'z_to_write',
  'draw': 'z_to_draw', 'wash': 'z_to_wash', 'sing': 'z_to_sing', 'swim': 'z_to_swim', 'jump': 'z_to_jump',
  'happy': 'x_happy', 'sad': 'x_sad', 'angry': 'x_angry', 'scared': 'x_scared', 'surprised': 'x_surprised',
  'excited': 'x_excited',
};

/// The picture file of an owner art name.
String studioArt(String name) => 'assets/games/art/$name.webp';

/// Every picture this file can ask for (the test checks each one is in the app).
Iterable<String> get studioWordPictures => [..._art.values.map(studioArt), ...kStudioFriends.values];

/// Extra stickers for the scene: the app's own two children and a few friends. Saved as their emoji like any word.
const kStudioFriends = <String, String>{
  '👦': 'assets/characters/adam.webp',
  '👧': 'assets/characters/nour.webp',
  '🦉': 'assets/games/art/owl.webp',
  '🎈': 'assets/games/art/d_balloon.webp',
  '🦕': 'assets/games/art/brachio.webp',
  '🐬': 'assets/games/art/b_dolphin.webp',
  '🐙': 'assets/games/art/b_octopus.webp',
  '🏰': 'assets/games/art/b_castle.webp',
  '🌴': 'assets/games/art/b_palm1.webp',
  '🚒': 'assets/games/art/c_firetruck.webp',
};

String? wordArt(String vocabId) {
  final n = _art[vocabId];
  return n == null ? null : studioArt(n);
}

final Map<String, String> _byEmoji = () {
  final out = <String, String>{...kStudioFriends};
  for (final v in kVocab) {
    final a = wordArt(v.id);
    if (a != null) out.putIfAbsent(v.emoji, () => a);
  }
  return out;
}();

/// The picture for a saved emoji, or null (then the emoji itself is shown).
String? emojiArt(String emoji) => emoji.startsWith('art:') ? studioArt(emoji.substring(4)) : _byEmoji[emoji];

/// One word picture in a [size] x [size] square; the emoji when there is no picture or the file cannot be read.
class WordPicture extends StatelessWidget {
  final String emoji;
  final double size;
  const WordPicture(this.emoji, {super.key, required this.size});

  @override
  Widget build(BuildContext context) {
    final path = emojiArt(emoji);
    Widget fallback() => FittedBox(child: Text(emoji, style: TextStyle(fontSize: size, height: 1.1)));
    return SizedBox.square(
      dimension: size,
      child: path == null
          ? fallback()
          : Image.asset(path, fit: BoxFit.contain, filterQuality: FilterQuality.medium, excludeFromSemantics: true, errorBuilder: (_, _, _) => fallback()),
    );
  }
}
