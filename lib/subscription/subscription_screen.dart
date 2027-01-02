import 'dart:async';

import 'package:flutter/material.dart';

import '../design/layout.dart';
import '../l10n/strings.dart';
import '../legal/terms_screen.dart';
import 'entitlement.dart';
import 'plans.dart';
import 'promo.dart';
import 'promo_apple.dart';
import 'service.dart';
import '../design/app_bar.dart';

/// The subscription page. Reached ONLY from Parent settings (behind the parent PIN), never from a child screen.
/// Apple review rules shown here: price and period from the store, auto-renew text, a Restore button as clear as Buy,
/// privacy + terms links. Nothing is shown about a plan the store does not really sell.
class SubscriptionScreen extends StatefulWidget {
  final SubscriptionService service;

  /// Whether the "Have a code?" action may exist at all: only while subscriptions are on (or in the fake-store test mode).
  final bool? promoEnabled;

  /// Test hooks: the platform rule and Apple's redeem sheet.
  final bool? isIos;
  final Future<bool> Function()? appleRedeem;
  final PromoRedeemer? redeemer;
  const SubscriptionScreen({super.key, required this.service, this.promoEnabled, this.isIos, this.appleRedeem, this.redeemer});

  @override
  State<SubscriptionScreen> createState() => _SubscriptionScreenState();
}

class _SubscriptionScreenState extends State<SubscriptionScreen> {
  Entitlement _owned = Entitlement.none;
  List<PlanOffer>? _plans;
  bool _busy = false;
  String? _message;
  StreamSubscription<Entitlement>? _sub;

  @override
  void initState() {
    super.initState();
    EntitlementStore.load().then((e) {
      if (mounted) setState(() => _owned = e);
    });
    _sub = widget.service.updates.listen((e) {
      if (!mounted) return;
      setState(() {
        _owned = e;
        _busy = false;
        _message = tr2('تم تفعيل الاشتراك. شكراً لك!', 'Your subscription is active. Thank you!');
      });
    });
    widget.service.plans().then((p) {
      if (mounted) setState(() => _plans = p);
    });
  }

  @override
  void dispose() {
    _sub?.cancel();
    super.dispose();
  }

  Future<void> _restore() async {
    setState(() {
      _busy = true;
      _message = null;
    });
    await widget.service.restore();
    if (!mounted) return;
    // when nothing comes back, say so plainly
    await Future<void>.delayed(const Duration(seconds: 3));
    if (!mounted || !_busy) return;
    setState(() {
      _busy = false;
      _message = tr2('لم نجد اشتراكاً سابقاً على حساب المتجر هذا.', 'No earlier subscription was found on this store account.');
    });
  }

  PromoRoute get _promoRoute {
    if (!(widget.promoEnabled ?? (kSubscriptionEnabled || subscriptionTestMode))) return PromoRoute.none;
    final ios = widget.isIos ?? isIosPlatform;
    // iOS: Apple's sheet only (guideline 3.1.1). The self-made field is never built there.
    return promoRouteFor(isIos: ios, appleSheetAvailable: ios);
  }

  Future<void> _haveCode() async {
    if (_promoRoute == PromoRoute.appleSheet) {
      final ok = await (widget.appleRedeem ?? presentAppleRedeemSheet)();
      if (!mounted) return;
      if (!ok) setState(() => _message = tr2('تعذّر فتح شاشة الكود الآن.', 'The code screen could not be opened right now.'));
      return;
    }
    final outcome = await showDialog<PromoOutcome>(
      context: context,
      builder: (_) => PromoCodeDialog(redeemer: widget.redeemer ?? PromoRedeemer()),
    );
    if (outcome == null || !mounted) return;
    if (outcome.result == PromoResult.ok) {
      final e = await EntitlementStore.load();
      if (!mounted) return;
      setState(() {
        _owned = e;
        _message = promoMessage(outcome);
      });
    }
  }

  String _periodText(PlanPeriod p) => p == PlanPeriod.year ? tr2('في السنة', 'per year') : tr2('في الشهر', 'per month');

  @override
  Widget build(BuildContext context) {
    final plans = _plans;
    return Scaffold(
      appBar: RAppBar(title: Text(tr2('الاشتراك', 'Subscription')), centerTitle: true),
      body: ResponsiveBody(
        child: ListView(
          key: const ValueKey('subscription_page'),
          padding: const EdgeInsets.all(20),
          children: [
            if (_owned.currentAt(DateTime.now()))
              Card(
                key: const ValueKey('subscription_active'),
                child: ListTile(
                  leading: const Icon(Icons.verified_rounded, color: Colors.green, size: 36),
                  title: Text(tr2('اشتراكك فعّال', 'Your subscription is active')),
                  subtitle: Text(tr2('كل المحتوى مفتوح لأطفالك.', 'All content is open for your children.')),
                ),
              ),
            if (plans == null)
              const Padding(padding: EdgeInsets.all(32), child: Center(child: CircularProgressIndicator()))
            else if (plans.isEmpty)
              Text(tr2('الاشتراك غير متاح الآن. حاول لاحقاً.', 'Subscriptions are not available right now. Please try later.'), key: const ValueKey('subscription_unavailable'))
            else
              for (final p in plans)
                Card(
                  key: ValueKey('plan_${p.id}'),
                  margin: const EdgeInsets.only(bottom: 12),
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Text(p.period == PlanPeriod.year ? tr2('سنوي', 'Yearly') : tr2('شهري', 'Monthly'), style: Theme.of(context).textTheme.titleLarge),
                        const SizedBox(height: 4),
                        Text('${p.price} ${_periodText(p.period)}', style: Theme.of(context).textTheme.headlineSmall),
                        const SizedBox(height: 12),
                        FilledButton(
                          key: ValueKey('buy_${p.id}'),
                          style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(56)),
                          onPressed: _busy || _owned.currentAt(DateTime.now())
                              ? null
                              : () async {
                                  setState(() {
                                    _busy = true;
                                    _message = null;
                                  });
                                  await widget.service.buy(p);
                                  if (mounted) setState(() => _busy = false);
                                },
                          child: Text(tr2('اشترك', 'Subscribe')),
                        ),
                      ],
                    ),
                  ),
                ),
            const SizedBox(height: 4),
            OutlinedButton(
              key: const ValueKey('restore_purchases'),
              style: OutlinedButton.styleFrom(minimumSize: const Size.fromHeight(56)),
              onPressed: _busy ? null : _restore,
              child: Text(tr2('استعادة المشتريات', 'Restore purchases')),
            ),
            if (_promoRoute != PromoRoute.none) ...[
              const SizedBox(height: 8),
              TextButton(
                key: const ValueKey('have_code'),
                style: TextButton.styleFrom(minimumSize: const Size.fromHeight(56)),
                onPressed: _busy ? null : _haveCode,
                child: Text(tr2('عندك كود؟', 'Have a code?')),
              ),
            ],
            if (_message != null) Padding(padding: const EdgeInsets.only(top: 12), child: Text(_message!, key: const ValueKey('subscription_message'), textAlign: TextAlign.center)),
            const SizedBox(height: 16),
            Text(
              tr2(
                'يتجدد الاشتراك تلقائياً في نهاية كل فترة بنفس السعر، ويمكنك إلغاؤه في أي وقت من إعدادات حسابك في المتجر (App Store أو Google Play) قبل نهاية الفترة. الدفع يتم عبر المتجر فقط ولا نرى بيانات بطاقتك.',
                'The subscription renews automatically at the end of each period at the same price. You can cancel any time in your store account settings (App Store or Google Play) before the period ends. Payment is handled only by the store; we never see your card.',
              ),
              key: const ValueKey('subscription_terms_text'),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 8),
            const LegalLinks(),
          ],
        ),
      ),
    );
  }
}

/// The words for every result (Arabic + English).
String promoMessage(PromoOutcome o) => switch (o.result) {
      PromoResult.ok => tr2('تم تفعيل ${o.days} يوم مجانًا', '${o.days} free days are active'),
      PromoResult.invalid => tr2('الكود غير صحيح. راجع الحروف وحاول مرة أخرى.', 'This code is not valid. Check the letters and try again.'),
      PromoResult.expired => tr2('انتهت صلاحية هذا الكود.', 'This code has expired.'),
      PromoResult.alreadyUsed => tr2('تم استخدام هذا الكود من قبل.', 'This code has already been used.'),
      PromoResult.revoked => tr2('تم إيقاف هذا الكود.', 'This code has been switched off.'),
      PromoResult.alreadySubscribed => tr2('اشتراكك فعّال بالفعل، لا حاجة للكود.', 'Your subscription is already active, no code needed.'),
      PromoResult.notAvailableHere => tr2('الأكواد غير متاحة هنا.', 'Codes are not available here.'),
    };

class PromoCodeDialog extends StatefulWidget {
  final PromoRedeemer redeemer;
  const PromoCodeDialog({super.key, required this.redeemer});

  @override
  State<PromoCodeDialog> createState() => _PromoCodeDialogState();
}

class _PromoCodeDialogState extends State<PromoCodeDialog> {
  final _c = TextEditingController();
  String? _error;
  bool _busy = false;

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  Future<void> _go() async {
    setState(() {
      _busy = true;
      _error = null;
    });
    final o = await widget.redeemer.redeem(_c.text);
    if (!mounted) return;
    if (o.result == PromoResult.ok) {
      Navigator.pop(context, o);
    } else {
      setState(() {
        _busy = false;
        _error = promoMessage(o);
      });
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
        key: const ValueKey('promo_dialog'),
        title: Text(tr2('عندك كود؟', 'Have a code?')),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            TextField(
              key: const ValueKey('promo_field'),
              controller: _c,
              autofocus: true,
              textCapitalization: TextCapitalization.characters,
              textDirection: TextDirection.ltr,
              decoration: const InputDecoration(hintText: 'ABCD-EFGH-JKLM'),
              onSubmitted: (_) => _go(),
            ),
            if (_error != null) Padding(padding: const EdgeInsets.only(top: 8), child: Text(_error!, key: const ValueKey('promo_error'))),
          ],
        ),
        actions: [
          TextButton(key: const ValueKey('promo_cancel'), onPressed: () => Navigator.pop(context), child: Text(tr2('إلغاء', 'Cancel'))),
          FilledButton(key: const ValueKey('promo_apply'), onPressed: _busy ? null : _go, child: Text(tr2('تفعيل', 'Apply'))),
        ],
      );
}
