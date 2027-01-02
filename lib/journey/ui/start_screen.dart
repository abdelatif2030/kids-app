import 'package:flutter/foundation.dart' show kReleaseMode;
import '../../online_gate.dart';
import '../../lazy_features.dart';
import '../../auth/auth_pictures.dart' show LoginPictureScreen, kAppleSignInAllowed, kGoogleSignInAllowed;
import '../../firebase_config.dart';
import '../avatars.dart';
import 'package:flutter/material.dart';

import '../../parent_screens.dart';
import '../../parent_settings.dart';
import '../../rest_screen.dart';
import '../../session_manager.dart';
import '../../l10n/app_locale.dart';
import '../../l10n/language_screen.dart';
import '../../l10n/strings.dart';
import '../../demo/demo_mode.dart';
import '../models.dart';
import '../repository.dart';
import 'child_shell.dart';
import 'kit.dart';
import 'onboarding.dart';
import 'privacy_screen.dart';
import '../../design/app_bar.dart';

/// The first screen: a welcome for a new device, or "who is playing?".
class StartScreen extends StatelessWidget {
  const StartScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: Listenable.merge([JourneyStore.instance, AppLocale.instance]),
      builder: (context, _) {
        if (AppLocale.instance.needsChoice) return const LanguageScreen();
        final store = JourneyStore.instance;
        return Scaffold(
          appBar: RAppBar(
            backgroundColor: Colors.transparent,
            foregroundColor: RC.ink,
            actions: [
              IconButton(
                iconSize: 30,
                tooltip: context.tr('start.parentSettings'),
                icon: const Icon(Icons.settings_rounded),
                onPressed: () => openParentArea(context),
              ),
            ],
          ),
          extendBodyBehindAppBar: true,
          body: PastelBackground(
            child: SafeArea(
              child: !store.ready
                  ? const Center(child: CircularProgressIndicator())
                  : (store.profiles.isEmpty ? const _Welcome() : const _Picker()),
            ),
          ),
        );
      },
    );
  }
}

class _Welcome extends StatelessWidget {
  const _Welcome();

  @override
  Widget build(BuildContext context) {
    // A phone held sideways is short: a smaller logo keeps the big "begin" button on the first screen.
    final short = MediaQuery.sizeOf(context).height < 520;
    return Center(
      child: SingleChildScrollView(
        padding: EdgeInsets.all(short ? 12 : 24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const SizedBox(height: 8),
            // The logo already spells the name in Latin letters; the Arabic name is shown under it.
            if (AppLocale.instance.isArabic && !short)
              Semantics(
                header: true,
                child: Text(context.tr('app.name'),
                    style: const TextStyle(fontSize: 44, fontWeight: FontWeight.w900, color: RC.ink)),
              ),
            const SizedBox(height: 8),
            Text(context.tr('app.tagline'), style: TextStyle(fontSize: short ? 17 : 22, color: RC.ink)),
            SizedBox(height: short ? 10 : 28),
            FilledButton.icon(
              style: FilledButton.styleFrom(
                minimumSize: const Size(260, 64),
                backgroundColor: RC.good,
              ),
              onPressed: () => DemoMode.shortChildForm ? _demoAdd(context) : Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const OnboardingFlow()),
              ),
              icon: const Icon(Icons.rocket_launch_rounded, size: 30),
              label: Text(context.tr('start.begin'), style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w900)),
            ),
            const SizedBox(height: 10),
            if (DemoMode.enabled) _demoBanner(context) else Text(context.tr('start.parentFirst'), style: const TextStyle(fontSize: 15, color: RC.ink)),
            const SizedBox(height: 18),
            _accountsDoor(context),
            // A relative on their own phone has no child profile; they come in through this door.
            if (familyRepository != null)
              TextButton.icon(
                key: const ValueKey('i_am_family_welcome'),
                onPressed: () => openFamily(context, asRelative: true, auth: teacherRepository, family: familyRepository),
                icon: const Icon(Icons.family_restroom_rounded),
                label: Text(tr2('أنا من العائلة (جد، جدة، قريب)', 'I am family (grandparent, relative)'), style: const TextStyle(fontSize: 17)),
              ),
            TextButton.icon(
              onPressed: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const PrivacyScreen()),
              ),
              icon: const Icon(Icons.privacy_tip_outlined),
              label: Text(context.tr('start.privacy'), style: const TextStyle(fontSize: 17)),
            ),
          ],
        ),
      ),
    );
  }
}

class _Picker extends StatelessWidget {
  const _Picker();

  /// Adding a child is a parent's job: it asks for the PIN when one is set.
  Future<void> _addChild(BuildContext context) async {
    if (DemoMode.shortChildForm) return _demoAdd(context);
    if (await ParentSettings.instance.hasPin()) {
      if (!context.mounted) return;
      final ok = await Navigator.push<bool>(
        context,
        MaterialPageRoute(builder: (_) => const PinEntryScreen(returnResult: true)),
      );
      if (ok != true) return;
    }
    if (!context.mounted) return;
    Navigator.push(context, MaterialPageRoute(builder: (_) => const OnboardingFlow()));
  }

  /// Picking a child starts child mode: it checks the daily limit and quiet hours first.
  Future<void> _enter(BuildContext context, ChildProfile child) => enterChildMode(context, child);

  @override
  Widget build(BuildContext context) {
    final store = JourneyStore.instance;
    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(loc('رحلتي'),
                style: TextStyle(fontSize: 44, fontWeight: FontWeight.w900, color: RC.ink)),
            const SizedBox(height: 6),
            Semantics(
              header: true,
              child: Text(loc('من سيلعب اليوم؟'),
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800, color: RC.ink)),
            ),
            const SizedBox(height: 20),
            Wrap(
              spacing: 16,
              runSpacing: 16,
              alignment: WrapAlignment.center,
              children: [
                for (final c in store.profiles)
                  SizedBox(
                    width: 150,
                    child: RCard(
                      color: c.id == store.activeId ? RC.yellow : RC.card,
                      outline: c.id == store.activeId ? RC.star : RC.outline,
                      semanticLabel: tr2('ابدأ اللعب: ${c.nickname}', 'Start playing: ${c.nickname}'),
                      onTap: () => _enter(context, c),
                      child: Column(
                        children: [
                          ChildAvatar(child: c, size: 86),
                          const SizedBox(height: 4),
                          Text(c.nickname,
                              textAlign: TextAlign.center,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                  fontSize: 20, fontWeight: FontWeight.w900, color: RC.ink)),
                          Text('⭐ ${store.progressOf(c.id).totalStars}',
                              style: const TextStyle(fontWeight: FontWeight.bold, color: RC.ink)),
                        ],
                      ),
                    ),
                  ),
                SizedBox(
                  width: 150,
                  child: RCard(
                    color: Colors.white.withAlpha(170),
                    semanticLabel: loc('إضافة طفل (للأهل)'),
                    onTap: () => _addChild(context),
                    child: Column(
                      children: [
                        SizedBox(height: 14),
                        Icon(Icons.add_circle_rounded, size: 58, color: RC.outline),
                        SizedBox(height: 10),
                        Text(loc('إضافة طفل'),
                            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: RC.ink)),
                        SizedBox(height: 14),
                      ],
                    ),
                  ),
                ),
              ],
            ),
            Padding(padding: const EdgeInsets.only(top: 16), child: _accountsDoor(context)),
            if (DemoMode.enabled) _demoBanner(context),
            // The door for grandparents and other relatives; hidden while the service is off.
            if (familyRepository != null)
              Padding(
                padding: const EdgeInsets.only(top: 20),
                child: TextButton.icon(
                  key: const ValueKey('i_am_family'),
                  onPressed: () => openFamily(context, asRelative: true, auth: teacherRepository, family: familyRepository),
                  icon: const Icon(Icons.family_restroom_rounded),
                  label: Text(tr2('أنا من العائلة (جد، جدة، قريب)', 'I am family (grandparent, relative)')),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

/// Sign in or create an account (e-mail, and Apple on iPhone; Google on the web only). Offline builds have no door: it
/// appears only once the online release gate is open. In a development run with ONLINE_DEV a missing Firebase config is explained.
Widget _accountsDoor(BuildContext context) {
  if (!lastOnlineGate.open) {
    if (kOnlineDevOverride && !kReleaseMode) {
      return Padding(
        padding: const EdgeInsets.symmetric(horizontal: 24),
        child: Text(
          tr2(
            'وضع التجربة مفعّل لكن ملف lib/firebase_options.dart ما زال بقيم تجريبية. انسخ ملف مشروعك الحقيقي ثم أعد التشغيل.',
            'Development mode is on, but lib/firebase_options.dart still has placeholder values. Copy your real project file and restart.',
          ),
          key: const ValueKey('accounts_dev_hint'),
          textAlign: TextAlign.center,
          style: const TextStyle(fontSize: 13, color: Color(0xFFB3261E)),
        ),
      );
    }
    return const SizedBox.shrink();
  }
  // Accounts only (first release): a parent signs in on the sign-in page. Nothing to offer once signed in (the account
  // is deleted in "Privacy and data"). The full online release opens the teachers and accounts section instead.
  final accountsOnly = lastOnlineGate.accountsOnly;
  if (accountsOnly && teacherRepository?.currentUser != null) return const SizedBox.shrink();
  final how = [
    if (kGoogleSignInAllowed) 'Google',
    if (kAppleSignInAllowed) 'Apple',
    tr2('بريد', 'e-mail'),
  ].join(tr2(' أو ', ' or '));
  return FilledButton.icon(
    key: const ValueKey('accounts_door'),
    style: FilledButton.styleFrom(minimumSize: const Size(260, 52), backgroundColor: Colors.white, foregroundColor: const Color(0xFF2D3A5C)),
    onPressed: () => Navigator.push(
      context,
      MaterialPageRoute(
        builder: (page) => accountsOnly ? LoginPictureScreen(onDone: () => Navigator.of(page).pop()) : const LazyTeachersEntry(),
      ),
    ),
    icon: const Icon(Icons.account_circle_rounded, size: 30),
    label: Text(tr2('تسجيل الدخول / حساب جديد ($how)', 'Sign in / New account ($how)'), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
  );
}

/// The demo's way to add a child: no PIN, no e-mail; then straight into child mode.
Future<void> _demoAdd(BuildContext context) async {
  final child = await Navigator.push<ChildProfile>(context, MaterialPageRoute(builder: (_) => const DemoCreateChildScreen()));
  if (child != null && context.mounted) await enterChildMode(context, child);
}

Widget _demoBanner(BuildContext context) => DemoBanner(onReset: () => confirmAndResetDemo(context));

/// Picking a child starts child mode: it checks the daily limit and quiet hours first.
/// With [untilLeft] the future completes only when the child's pages are closed again (the parent left child mode).
bool _enteringChildMode = false;

Future<void> enterChildMode(BuildContext context, ChildProfile child, {bool untilLeft = false}) async {
  if (_enteringChildMode) return; // a second quick tap must not stack a second child shell
  _enteringChildMode = true;
  Future<Object?>? left;
  try {
    final session = SessionManager.instance;
    final blocked = await session.check();
    if (!context.mounted) return;
    await JourneyStore.instance.setActive(child.id);
    if (!context.mounted) return;
    if (blocked != null) {
      session.currentAge = child.age;
      goToRest(context, blocked);
      return;
    }
    await session.start(child.age);
    if (!context.mounted) return;
    left = Navigator.push<Object?>(context, MaterialPageRoute(builder: (_) => ChildShell(child: child)));
  } finally {
    _enteringChildMode = false;
  }
  if (untilLeft && left != null) await left;
}
