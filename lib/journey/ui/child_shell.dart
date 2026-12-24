import 'package:flutter/material.dart';

import '../../demo/demo_mode.dart';
import '../../lazy_features.dart';
import '../../offline/offline_ui.dart';
import '../../parent_screens.dart';
import '../../parent_settings.dart';
import '../../rest_screen.dart';
import '../../session_manager.dart';
import '../models.dart';
import '../repository.dart';
import '../../companion/companion_logic.dart';
import '../../companion/companion_service.dart';
import '../../companion/companion_store.dart';
import '../../family_time/family_time.dart';
import '../../media/rehlaty_audio_engine.dart';
import '../../media/welcome_voice.dart';
import '../../notifications/notification_events.dart';
import 'create_choice.dart';
import 'home_tab.dart';
import 'kit.dart';
import 'me_tab.dart';

/// The child's whole world: four big tabs (home, games, create, me). Leaving it
/// needs the parent PIN, and closing it ends the session's time counting.
class ChildShell extends StatefulWidget {
  final ChildProfile child;
  const ChildShell({super.key, required this.child});

  @override
  State<ChildShell> createState() => _ChildShellState();
}

class _ChildShellState extends State<ChildShell> {
  int _tab = 0;
  Animation<double>? _secondary;

  /// The session timer ran out (daily limit or quiet hours): the child's home goes to the gentle rest screen.
  /// Only when this page is the visible one; pages above it (a playing lesson video, a game) are never cut off,
  /// and the check runs again as soon as they close ([_onCovered]).
  void _checkRest() {
    final r = SessionManager.instance.reason.value;
    if (r == null || !mounted) return;
    if (ModalRoute.of(context)?.isCurrent != true) return;
    restIfTimeUp(context);
  }

  void _onCovered(AnimationStatus s) {
    if (s == AnimationStatus.dismissed) WidgetsBinding.instance.addPostFrameCallback((_) => _checkRest());
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final a = ModalRoute.of(context)?.secondaryAnimation;
    if (a != _secondary) {
      _secondary?.removeStatusListener(_onCovered);
      _secondary = a;
      _secondary?.addStatusListener(_onCovered);
    }
  }

  @override
  void initState() {
    super.initState();
    SessionManager.instance.reason.addListener(_checkRest);
    CompanionStore.currentChildId = widget.child.id;
    // Today's plan and the weekly summary become notifications once, from real data.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _checkRest(); // the time may already be up (the notifier only reports changes)
      NotificationEvents.refresh(widget.child);
      // The companion greets by voice only when the parent switched automatic narration on (and never twice in a row).
      WelcomeVoice.playOnce(); // «أهلاً بيكم يا أبطال», once per app run
      CompanionStore.noteAge(widget.child.id, widget.child.age);
      FamilyTimeStore.remind(widget.child.id, widget.child.nickname);
      if (EnginePrefs.instance.autoNarration) {
        CompanionService.react(widget.child.id, CompanionMoment.greet, age: widget.child.age).then((r) {
          if (r == null) RehlatyAudioEngine.instance.say('welcome_back'); // Adam's greeting (an approved recording once listed, else the device voice)
        });
      }
    });
  }

  @override
  void dispose() {
    SessionManager.instance.reason.removeListener(_checkRest);
    _secondary?.removeStatusListener(_onCovered);
    if (CompanionStore.currentChildId == widget.child.id) CompanionStore.currentChildId = null;
    // Deferred so listeners are not notified in the middle of tearing down.
    WidgetsBinding.instance.addPostFrameCallback((_) => SessionManager.instance.stop());
    super.dispose();
  }

  /// The lock button («خروج للأهل»). With a screen below this one (the start / who-plays screen) a correct PIN leaves child mode.
  /// When this screen is the first one of the app there is nothing to go back to, so «pop» did nothing and the parent saw no
  /// change after typing the PIN (owner report 2026-12-05): then the parent area opens instead.
  Future<void> _exit() async {
    if (!await ParentSettings.instance.hasPin()) {
      if (!mounted) return;
      if (Navigator.of(context).canPop() && !DemoMode.enabled) {
        Navigator.pop(context);
      } else {
        await openParentArea(context); // no PIN yet: the grown-up question, then creating the PIN (never settings without a PIN)
      }
      return;
    }
    if (!mounted) return;
    final ok = await Navigator.push<bool>(context, MaterialPageRoute(builder: (_) => const PinEntryScreen(returnResult: true)));
    if (ok == true && mounted) await _leave();
  }

  Future<void> _leave() async {
    // The demo has no start page: leaving child mode would just open the child's home again (HomeEntry), so the parent saw nothing
    // happen after the PIN. There the parent area opens on top of the home; going back returns to the home.
    if (Navigator.of(context).canPop() && !DemoMode.enabled) {
      Navigator.pop(context);
    } else {
      await Navigator.push(context, MaterialPageRoute(builder: (_) => const LazySettings()));
    }
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) {
        if (didPop) return;
        if (_tab != 0) {
          setState(() => _tab = 0); // system Back on games / create / me / more goes home first; the PIN only from the home tab
          return;
        }
        _exit();
      },
      child: ListenableBuilder(
        listenable: JourneyStore.instance,
        builder: (context, _) {
          final child = JourneyStore.instance.profileById(widget.child.id) ?? widget.child;
          final tabs = [
            HomeTab(child: child, onExit: _exit, onTab: (i) => setState(() => _tab = i)),
            _GamesTab(child: child, onBack: () => setState(() => _tab = 0)),
            CreateChoiceScreen(key: const ValueKey('create_tab'), child: child, onBack: () => setState(() => _tab = 0)),
            MeTab(child: child, onBack: () => setState(() => _tab = 0), onMore: () => setState(() => _tab = 4)),
            HomeTab(key: const ValueKey('more_tab'), more: true, child: child, onExit: _exit, onTab: (i) => setState(() => _tab = i)),
          ];
          // No bottom bar or side rail (owner request 2026-11-12): every place is reached from the pictures — the home's
          // islands (games, cartoons, learning, drawing), the child's picture and «مكافآتي» open «أنا», and «أنا» has
          // «المزيد». Each page has its own back arrow to the home.
          return Scaffold(
            body: Column(
              children: [
                const OfflineBanner(),
                Expanded(
                  child: PastelBackground(
                    child: SafeArea(
                      child: KeyedSubtree(key: const ValueKey('tab_body'), child: tabs[_tab]),
                    ),
                  ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}

class _GamesTab extends StatefulWidget {
  final ChildProfile child;
  final VoidCallback onBack;
  const _GamesTab({required this.child, required this.onBack});

  @override
  State<_GamesTab> createState() => _GamesTabState();
}

class _GamesTabState extends State<_GamesTab> {
  /// false: the two cards (learning / fun); true: the ten-island learning hub.
  bool _learning = false;

  @override
  Widget build(BuildContext context) {
    if (!_learning) {
      return LazyGamesChoice(
        onBack: widget.onBack,
        onEducational: () => setState(() => _learning = true),
        onFun: () => Navigator.push(context, MaterialPageRoute<void>(builder: (_) => LazyFunGames(child: widget.child))),
      );
    }
    // The learning games hub: ten islands (letters, numbers, shapes...), each opening its own games. It fills the whole area.
    return LazyGamesHub(child: widget.child, onBack: () => setState(() => _learning = false));
  }
}
