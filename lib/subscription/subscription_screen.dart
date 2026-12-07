import 'dart:async';

import 'package:flutter/material.dart';

import '../design/layout.dart';
import '../l10n/strings.dart';
import '../legal/terms_screen.dart';
import 'entitlement.dart';
import 'plans.dart';
import 'service.dart';

/// The subscription page. Reached ONLY from Parent settings (behind the parent PIN), never from a child screen.
/// Apple review rules shown here: price and period from the store, auto-renew text, a Restore button as clear as Buy,
/// privacy + terms links. Nothing is shown about a plan the store does not really sell.
class SubscriptionScreen extends StatefulWidget {
  final SubscriptionService service;
  const SubscriptionScreen({super.key, required this.service});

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

  String _periodText(PlanPeriod p) => p == PlanPeriod.year ? tr2('في السنة', 'per year') : tr2('في الشهر', 'per month');

  @override
  Widget build(BuildContext context) {
    final plans = _plans;
    return Scaffold(
      appBar: AppBar(title: Text(tr2('الاشتراك', 'Subscription')), centerTitle: true),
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
