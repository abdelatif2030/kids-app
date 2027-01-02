import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:ui_web' as ui_web;

import 'package:flutter/material.dart';

import 'web_game.dart';

bool get webGameViewSupported => true;

int _viewCount = 0;

/// On the web a game runs right inside the page: a `<div>` platform view, the game's script loaded once from the
/// app's own files (allowed by the site's `script-src 'self'`), and messages back through a Dart callback.
class WebGameView extends StatefulWidget {
  final WebGame game;
  final Map<String, Object?> config;
  final void Function(String json) onMessage;
  const WebGameView({super.key, required this.game, required this.config, required this.onMessage});

  @override
  State<WebGameView> createState() => _WebGameViewState();
}

class _WebGameViewState extends State<WebGameView> {
  late final String _viewType = 'web-game-${widget.game.id}-${_viewCount++}';
  JSObject? _handle;
  JSObject? _root;
  JSFunction? _stopCards;
  bool _disposed = false;

  JSObject get _doc => globalContext.getProperty<JSObject>('document'.toJS);

  @override
  void initState() {
    super.initState();
    WebGameBridge.tryBack = () async {
      try {
        if (!globalContext.has('crBack')) return false;
        final r = globalContext.callMethod<JSAny?>('crBack'.toJS);
        return r.dartify() == true;
      } catch (_) {
        return false;
      }
    };
    ui_web.platformViewRegistry.registerViewFactory(_viewType, (int id) {
      final div = _doc.callMethod<JSObject>('createElement'.toJS, 'div'.toJS);
      div.getProperty<JSObject>('style'.toJS).setProperty('cssText'.toJS, 'position:relative;width:100%;height:100%;overflow:hidden'.toJS);
      _root = div;
      _whenLoaded(() => _start(div));
      return div;
    });
  }

  /// Games built on the shared three.js engine (assets/games/three_shared.js sets window.__THREE__); their game.js throws without it.
  static const _sharedThree = {
    'air_race', 'archer_bridge', 'ball_scoop', 'carnival_race', 'cloud_dash', 'coastal_drive', 'dino_grow', 'dune_titans', 'golden_tail',
    'gummy_squad', 'ice_dragon', 'moto_race', 'nutmeg_rush', 'ocean_defense', 'rain_circuit', 'rhythm', 'samurai', 'splash_race',
    'squad_shooter', 'summit_rush', 'sunset_highway', 'temple_army', 'tomb_puzzle',
    'learn_animals', 'learn_ball', 'learn_counting', 'learn_day', 'learn_ladders', 'learn_letters', 'learn_maze', 'learn_pattern',
    'learn_shapes', 'learn_sort', 'learn_treasure',
    'alien_sky', 'rhino_summit', 'fizz_runner', 'hamster_warrior', 'space_store',
    'barrel_knights', 'deep_sea', 'fox_family', 'happy_farm', 'hungry_frog', 'pumpkin_pie', 'zombie_rooftop', 'gum_ball', 'mud_trail',
    'nile_boats', 'snow_train', 'nile_roll', 'marble_dozer', 'creator_tycoon',
    'castaway_raft', 'viking_sling', 'ice_rink', 'sky_capy', 'rug_cleaning', 'pearl_divers', 'gem_quarry', 'sky_jumper', 'sky_ace', 'honey_farm', 'hot_spring', 'mars_farm', 'winter_camp', 'chomp_maze', 'hop_world',
  };

  /// Games with their own look (assets/games/`<folder>`/skin.css). On phones the game's index.html links it; here the game
  /// runs inside the app's page, so the app must add it itself, or pictures show at full size and cover the buttons.
  static const _skinned = {
    'air_race', 'alien_sky', 'ball_scoop', 'carnival_race', 'coastal_drive', 'deep_sea', 'dune_titans', 'fizz_runner',
    'fox_family', 'golden_tail', 'gum_ball', 'hamster_warrior', 'happy_farm', 'hungry_frog', 'jungle_adventure',
    'moto_race', 'ocean_defense', 'pumpkin_pie', 'rain_circuit', 'rhino_summit', 'rhythm', 'samurai', 'space_store',
    'splash_race', 'summit_rush', 'sunset_highway', 'zombie_rooftop',
  };

  /// Games whose menus stand in front of their painted picture (their index.html loads menubg.js).
  static const _postered = {
    'air_race', 'alien_sky', 'ball_scoop', 'barrel_knights', 'card_battle', 'carnival_race', 'castaway_raft', 'cloud_dash',
    'coastal_drive', 'deep_sea', 'dino_grow', 'dune_titans', 'fizz_runner', 'fox_family', 'frost_coil', 'gem_quarry', 'golden_tail',
    'gum_ball', 'gummy_squad', 'hamster_warrior', 'happy_farm', 'hero_tower', 'hop_world', 'hot_spring', 'hungry_frog', 'ice_rink',
    'jungle_adventure', 'marble_dozer', 'mars_farm', 'moto_race', 'mud_trail', 'nile_boats', 'nutmeg_rush', 'ocean_defense', 'pin_puzzle',
    'pumpkin_pie', 'rain_circuit', 'rhino_summit', 'rhythm', 'rug_cleaning', 'sky_ace', 'sky_capy', 'snow_train', 'space_store',
    'splash_race', 'summit_rush', 'sunset_highway', 'sweet_tray', 'temple_army', 'tomb_puzzle', 'trick_or_treat', 'viking_sling',
    'winter_camp', 'zombie_rooftop',
  };

  /// The same shared scripts a game's own page loads: one look for the corner buttons, and the menu pictures.
  /// Nothing waits for them: a game plays without them.
  void _addShared() {
    for (final name in ['shared_controls', 'menubg', 'levelart']) {
      if (_doc.callMethod<JSObject?>('getElementById'.toJS, '$name-js'.toJS) != null) continue;
      final s = _doc.callMethod<JSObject>('createElement'.toJS, 'script'.toJS);
      s.setProperty('id'.toJS, '$name-js'.toJS);
      s.setProperty('src'.toJS, ui_web.assetManager.getAssetUrl('assets/games/$name.js').toJS);
      _doc.getProperty<JSObject>('head'.toJS).callMethod<JSAny?>('append'.toJS, s);
    }
  }

  void _addMenuPicture(JSObject div, String base) {
    final folder = widget.game.folder;
    if (!_postered.contains(folder) || !globalContext.has('rkMenuBg')) return;
    globalContext.callMethod<JSAny?>('rkMenuBg'.toJS, div, base.toJS, folder.toJS);
  }

  /// The level cards with pictures. A game's own page (phones) loads them itself; here the app must start them.
  void _addLevelCards(String base) {
    void start() {
      if (_disposed || _stopCards != null || !globalContext.has('rkLevelArt')) return;
      _stopCards = globalContext.callMethod<JSFunction?>('rkLevelArt'.toJS, widget.game.folder.toJS, base.toJS);
    }

    start();
    if (_stopCards == null) _doc.callMethod<JSObject?>('getElementById'.toJS, 'levelart-js'.toJS)?.callMethod<JSAny?>('addEventListener'.toJS, 'load'.toJS, (() => start()).toJS);
  }

  void _addSkin() {
    final folder = widget.game.folder;
    if (!_skinned.contains(folder) || _doc.callMethod<JSObject?>('getElementById'.toJS, '$folder-css'.toJS) != null) return;
    final link = _doc.callMethod<JSObject>('createElement'.toJS, 'link'.toJS);
    link.setProperty('id'.toJS, '$folder-css'.toJS);
    link.setProperty('rel'.toJS, 'stylesheet'.toJS);
    link.setProperty('href'.toJS, ui_web.assetManager.getAssetUrl('assets/games/$folder/skin.css').toJS);
    _doc.getProperty<JSObject>('head'.toJS).callMethod<JSAny?>('append'.toJS, link);
  }

  void _whenLoaded(void Function() then) {
    _addSkin();
    _addShared();
    if (_sharedThree.contains(widget.game.folder) && !globalContext.has('__THREE__')) {
      final existing = _doc.callMethod<JSObject?>('getElementById'.toJS, 'three-shared-js'.toJS);
      final s = existing ?? _doc.callMethod<JSObject>('createElement'.toJS, 'script'.toJS);
      s.callMethod<JSAny?>('addEventListener'.toJS, 'load'.toJS, (() => _loadGame(then)).toJS);
      s.callMethod<JSAny?>('addEventListener'.toJS, 'error'.toJS, _failedLoad.toJS);
      if (existing == null) {
        s.setProperty('id'.toJS, 'three-shared-js'.toJS);
        s.setProperty('src'.toJS, ui_web.assetManager.getAssetUrl('assets/games/three_shared.js').toJS);
        _doc.getProperty<JSObject>('head'.toJS).callMethod<JSAny?>('append'.toJS, s);
      }
      return;
    }
    _loadGame(then);
  }

  /// A script that cannot be fetched: remove the dead tags (so Try again can add fresh ones) and tell the screen.
  void _failedLoad() {
    for (final id in ['three-shared-js', '${widget.game.id}-js']) {
      final el = _doc.callMethod<JSObject?>('getElementById'.toJS, id.toJS);
      if (el != null && !globalContext.has(id == 'three-shared-js' ? '__THREE__' : widget.game.global)) el.callMethod<JSAny?>('remove'.toJS);
    }
    if (!_disposed) widget.onMessage('{"type":"load_failed"}');
  }

  void _loadGame(void Function() then) {
    if (globalContext.has(widget.game.global)) {
      then();
      return;
    }
    final existing = _doc.callMethod<JSObject?>('getElementById'.toJS, '${widget.game.id}-js'.toJS);
    final script = existing ?? _doc.callMethod<JSObject>('createElement'.toJS, 'script'.toJS);
    script.callMethod<JSAny?>('addEventListener'.toJS, 'load'.toJS, (() => then()).toJS);
    script.callMethod<JSAny?>('addEventListener'.toJS, 'error'.toJS, _failedLoad.toJS);
    if (existing == null) {
      script.setProperty('id'.toJS, '${widget.game.id}-js'.toJS);
      script.setProperty('src'.toJS, ui_web.assetManager.getAssetUrl(widget.game.bundle).toJS);
      _doc.getProperty<JSObject>('head'.toJS).callMethod<JSAny?>('append'.toJS, script);
    }
  }

  void _start(JSObject div) {
    if (_disposed) return;
    final api = globalContext.getProperty<JSObject>(widget.game.global.toJS);
    final base = ui_web.assetManager.getAssetUrl(widget.game.base);
    final config = {...widget.config, 'base': base}.jsify();
    final post = ((JSAny? msg) {
      final dart = msg.dartify();
      if (!_disposed) widget.onMessage(jsonEncode(dart));
    }).toJS;
    // the way out for a game screen that has no back button of its own (shared_controls.js draws one and calls this)
    globalContext.setProperty(
      'rkExit'.toJS,
      (() {
        if (!_disposed) widget.onMessage('{"type":"exit"}');
      }).toJS,
    );
    _handle = api.callMethod<JSObject>('start'.toJS, div, config, post);
    _addMenuPicture(div, base);
    _addLevelCards(base);
    // tell the screen as soon as the game has put its first button (its menu) on the page, so the loading poster goes away at once
    var ticks = 0;
    Timer.periodic(const Duration(milliseconds: 60), (t) {
      if (_disposed || ++ticks > 50) {
        t.cancel();
        return;
      }
      final b = div.callMethod<JSObject?>('querySelector'.toJS, 'button'.toJS);
      if (b != null) {
        t.cancel();
        widget.onMessage('{"type":"ready"}');
      }
    });
  }

  @override
  void dispose() {
    _disposed = true;
    WebGameBridge.tryBack = null;
    globalContext.delete('rkExit'.toJS);
    _stopCards?.callAsFunction();
    _stopCards = null;
    final canvases = _canvases(); // taken before the game removes them
    _handle?.callMethod<JSAny?>('dispose'.toJS);
    canvases.forEach(_free);
    _root = null;
    _handle = null; // the view factory stays registered for good and holds this State: it must not hold the game too
    super.dispose();
  }

  List<JSObject> _canvases() {
    final list = _root?.callMethod<JSObject>('querySelectorAll'.toJS, 'canvas'.toJS);
    if (list == null) return const [];
    final n = list.getProperty<JSNumber>('length'.toJS).toDartInt;
    return [for (var i = 0; i < n; i++) list.getProperty<JSObject>(i.toJS)];
  }

  /// A phone browser gives a page little graphics memory and reloads it when that runs out (the child is thrown out of
  /// the app and it starts again). Each game left behind must hand its memory back at once, not when the browser likes.
  void _free(JSObject canvas) {
    try {
      final gl = canvas.callMethod<JSObject?>('getContext'.toJS, 'webgl2'.toJS);
      gl?.callMethod<JSObject?>('getExtension'.toJS, 'WEBGL_lose_context'.toJS)?.callMethod<JSAny?>('loseContext'.toJS);
      canvas.setProperty('width'.toJS, 0.toJS);
      canvas.setProperty('height'.toJS, 0.toJS);
    } catch (_) {
      // an old browser without the extension: the canvas goes with the page's own cleanup
    }
  }

  @override
  Widget build(BuildContext context) => HtmlElementView(viewType: _viewType);
}
