import 'package:flutter/foundation.dart' show kReleaseMode;

/// The two plans (owner decision 2026-11-30): monthly and yearly, nothing else. NO lifetime, no permanent free tier.
/// The PRICE is never written here: it always comes from the store (so it follows the country and currency).
///
/// OWNER TODO before this can work: create these two auto-renewing subscriptions with exactly these ids in App Store Connect
/// and Google Play Console (target price 150 EGP monthly, 600 EGP yearly, owner decision 2026-12-07) and switch [kSubscriptionEnabled] on.
const String kProductMonthly = 'rehlaty_monthly';
const String kProductYearly = 'rehlaty_yearly';
const Set<String> kProductIds = {kProductMonthly, kProductYearly};

/// Off until the products exist in both stores AND the owner has decided what the free taste is: nothing is shown to anyone
/// while it is off (no placeholder screens, Apple review rule).
const bool kSubscriptionEnabled = false;

/// DEVELOPMENT ONLY. `flutter run --dart-define=SUBS_TEST=true` (debug/profile only, never a release build) shows the subscription
/// page in Parent settings with a FAKE store (fake prices, nothing is charged, nothing leaves the device) so the owner can try
/// buy / restore before any store account exists. A release build ignores it.
const bool kSubscriptionTestFlag = bool.fromEnvironment('SUBS_TEST');
bool get subscriptionTestMode => kSubscriptionTestFlag && !kReleaseMode;

enum PlanPeriod { month, year }

/// One plan as the store describes it.
class PlanOffer {
  final String id;
  final String title;
  final String price; // already formatted by the store, e.g. "EGP 150.00"
  final PlanPeriod period;
  const PlanOffer({required this.id, required this.title, required this.price, required this.period});
}
