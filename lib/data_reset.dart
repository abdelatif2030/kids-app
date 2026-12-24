import 'coloring/coloring_store.dart';
import 'games/web_games/web_game.dart' show kWebGames, kLearnWebGames;
import 'games/web_games/web_game_store.dart';
import 'adventures/adventure_store.dart';
import 'everyday/everyday_store.dart';
import 'family_time/family_time.dart';
import 'companion/companion_store.dart';
import 'world/world_look.dart';
import 'world/world_progress.dart';
import 'notifications/notification_store.dart';
import 'family/family_prefs.dart';
import 'family/family_seen.dart';
import 'family/outbox.dart';

import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import 'journey/avatars.dart';
import 'journey/favorites.dart';
import 'journey/feelings.dart';
import 'journey/repository.dart';
import 'journey/resume.dart';
import 'video_controls.dart' show VideoControls;
import 'watch_history.dart';
import 'l10n/strings.dart';

/// Deletes what the app learned about the children from this device: profiles,
/// finished activities, skill results, watch history, daily time, the weekly
/// plan and the parent's notes. The parent PIN and the time limits stay.
Future<void> deleteChildData() async {
  await JourneyStore.instance.resetAll();
  await NotificationStore.instance.clearAll();
  ChildPhotoStore.clearCache();
  final prefs = await SharedPreferences.getInstance();
  // Every web game keeps its saves under its own store key; derive them so a new
  // game can never be left out of "delete all data".
  final gameKeys = <String>{
    for (final g in kWebGames) g.storeKey,
    for (final g in kLearnWebGames.values) g.storeKey,
  };
  for (final key in prefs.getKeys().toList()) {
    if (gameKeys.contains(key) ||
        key == 'onboarding_draft' ||
        key == 'watch_history' ||
        key == 'skill_events' ||
        key == 'parent_notes' ||
        key == 'home_tasks' ||
        key == 'learning_records' ||
        key == 'story_state' ||
        key == 'literacy_state' ||
        key == 'family_gallery' ||
        key == 'last_age' ||
        key == 'resume_state' ||
        key == 'feeling_log' ||
        key == 'world_seen' ||
        key == 'world_look' ||
        key == 'companion_state' ||
        key == 'adventures' ||
        key == 'everyday_done' ||
        key == 'family_time' ||
        key == 'favorites' ||
        key == 'video_hidden_child' ||
        key == 'game_completions' ||
        key == 'learn_points' ||
        key == 'carnival_race' ||
        key == 'jungle_adventure' ||
        key == 'happy_farm' ||
        key == 'pumpkin_pie' ||
        key == 'samurai' ||
        key == 'golden_tail' ||
        key == 'ocean_defense' ||
        key == 'moto_race' ||
        key == 'rhythm' ||
        key == 'splash_race' ||
        key == 'space_store' ||
        key == 'fox_family' ||
        key == 'air_race' ||
        key == 'zombie_rooftop' ||
        key == 'gum_ball' ||
        key == 'deep_sea' ||
        key == 'coastal_drive' ||
        key == 'hungry_frog' ||
        key == 'frost_coil' ||
        key == 'hero_tower' ||
        key == 'cloud_dash' ||
        key == 'sky_capy' ||
        key == 'marble_dozer' ||
        key == 'dune_titans' ||
        key == 'castaway_raft' ||
        key == 'winter_camp' ||
        key == 'rain_circuit' ||
        key == 'squad_shooter' ||
        key == 'archer_bridge' ||
        key == 'alien_sky' ||
        key == 'rhino_summit' ||
        key == 'sunset_highway' ||
        key == 'sky_jumper' ||
        key == 'temple_army' ||
        key == 'rug_cleaning' ||
        key == 'fashion_queen' ||
        key == 'girls_world' ||
        key == 'gummy_squad' ||
        key == 'barrel_knights' ||
        key == 'sweet_tray' ||
        key == 'tomb_puzzle' ||
        key == 'ice_rink' ||
        key == 'dino_grow' ||
        key == 'card_battle' ||
        key == 'viking_sling' ||
        key == 'trick_or_treat' ||
        key == 'nutmeg_rush' ||
        key == 'sky_ace' ||
        key == 'gem_quarry' ||
        key == 'pin_puzzle' ||
        key == 'mars_farm' ||
        key == 'hop_world' ||
        key == 'hot_spring' ||
        key == 'fizz_runner' ||
        key == 'chomp_maze' ||
        key == 'hamster_warrior' ||
        key == 'ball_scoop' ||
        key == 'ice_dragon' ||
        key == 'honey_farm' ||
        key == 'pearl_divers' ||
        key == 'creator_tycoon' ||
        key == 'video_completions' ||
        key == 'wordbook_seen' ||
        key == 'family_prefs' ||
        key == 'family_seen' ||
        key == 'family_outbox' ||
        key == 'ai_assistant_enabled' ||
        key.startsWith('child_photo_') ||
        key.startsWith('coloring_') ||
        key.startsWith('used_') ||
        key.startsWith('bonus_') ||
        key.startsWith('plan_target_')) {
      await prefs.remove(key);
    }
  }
}

/// Deletes one child and everything this device stored about them: their
/// profile and progress, skill results, learning records, home tasks, story
/// place and favourites, letter review state, and their gallery. Other
/// children, the PIN and the settings stay. Time used (a per-device total)
/// is not tied to a child and stays.
Future<void> deleteOneChild(String childId) async {
  final prefs = await SharedPreferences.getInstance();

  Future<void> filterList(String key, bool Function(Map<String, dynamic>) keep) async {
    final raw = prefs.getString(key);
    if (raw == null) return;
    final list = [for (final e in jsonDecode(raw) as List<dynamic>) e as Map<String, dynamic>];
    await prefs.setString(
      key,
      jsonEncode([
        for (final e in list)
          if (keep(e)) e,
      ]),
    );
  }

  Future<void> dropKey(String key) async {
    final raw = prefs.getString(key);
    if (raw == null) return;
    final map = jsonDecode(raw) as Map<String, dynamic>..remove(childId);
    await prefs.setString(key, jsonEncode(map));
  }

  await filterList('skill_events', (e) => e['c'] != childId);
  await filterList('learning_records', (e) => e['c'] != childId);
  await filterList('home_tasks', (e) => e['c'] != childId);
  await filterList('family_gallery', (e) => e['c'] != childId);
  await filterList('watch_history', (e) => e['k'] != childId); // ('c' there means "completed")
  await dropKey('story_state');
  await dropKey('literacy_state');
  await dropKey('video_completions');
  await dropKey('game_completions');
  await dropKey('learn_points');
  await dropKey('wordbook_seen');
  await WebGameStore.forgetChild(childId);
  await ColoringStore.forgetChild(childId);
  await ChildPhotoStore.delete(childId);
  await ResumeStore.forget(childId);
  await FeelingStore.forget(childId);
  await WorldStore.forget(childId);
  await WorldLookStore.forget(childId);
  await CompanionStore.forget(childId);
  await AdventureStore.forget(childId);
  await EverydayStore.forget(childId);
  await FamilyTimeStore.forget(childId);
  await FavoritesStore.forget(childId);
  await FamilyPrefs.forget(childId);
  await VideoControls.forget(childId);
  await FamilySeen.forget(childId);
  await FamilyOutbox.instance.removeForChild(childId);
  await NotificationStore.instance.removeChild(childId);
  await JourneyStore.instance.deleteProfile(childId);
}

/// Everything this device holds about one child, as plain data a parent can
/// read and keep (a data export). Nothing is sent anywhere by this function.
Future<Map<String, dynamic>> exportChildData(String childId) async {
  final prefs = await SharedPreferences.getInstance();
  final store = JourneyStore.instance;

  List<dynamic> mine(String key) {
    final raw = prefs.getString(key);
    if (raw == null) return [];
    return [
      for (final e in jsonDecode(raw) as List<dynamic>)
        if ((e as Map<String, dynamic>)['c'] == childId) e,
    ];
  }

  dynamic byChild(String key) {
    final raw = prefs.getString(key);
    if (raw == null) return null;
    return (jsonDecode(raw) as Map<String, dynamic>)[childId];
  }

  return {
    'exportedAt': DateTime.now().toIso8601String(),
    'note': loc('هذه البيانات محفوظة على هذا الجهاز فقط. لم تُرسل إلى أي مكان.'),
    'profile': store.profileById(childId)?.toJson(),
    'hasPhotoOnDevice': store.profileById(childId)?.hasPhoto ?? false,
    'activities': [for (final a in store.attemptsOf(childId)) a.toJson()],
    'skillEvents': mine('skill_events'),
    'learningRecords': mine('learning_records'),
    'homeTasks': mine('home_tasks'),
    'gallery': mine('family_gallery'),
    'watched': [
      for (final e in await WatchHistory.load())
        if (e.childId == childId) e.toJson(),
    ],
    'stories': byChild('story_state'),
    'letters': byChild('literacy_state'),
    'world': byChild('world_seen'),
    'worldLook': byChild('world_look'),
    'companion': byChild('companion_state'),
    'weeklyAdventures': byChild('adventures'),
    'everydayLearning': byChild('everyday_done'),
    'familyTime': byChild('family_time'),
  };
}
