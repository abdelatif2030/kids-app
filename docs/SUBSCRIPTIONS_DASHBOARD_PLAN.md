# Subscriptions: following customers and promo codes (plan, 2026-12-27)

Owner request: one easy place to see subscriptions (how many active, how many stopped) and to manage offers. Nothing here is built yet; subscriptions are still off (`kSubscriptionEnabled = false`).

## Recommendation
**Step 1 (with the first paid release, no code):** use the two store dashboards.

| Need | Google Play Console | App Store Connect |
|---|---|---|
| Active, new, cancelled subscribers, revenue | Subscription reports | Subscriptions and Trends reports |
| Offer codes (Ramadan, schools, influencers) | Promo codes and offers | Offer Codes (one-time or a custom word) |
| Stop an offer | yes, in the console | yes, deactivate the offer code |

No app update is needed to start or stop a store offer, and no child data leaves the app.

**Step 2 (only if two dashboards become too slow):** one private web page for the owner.
- A: **RevenueCat** dashboard. Both stores in one screen, free up to 2,500 USD of monthly tracked revenue at the time of writing. Cost: a third-party SDK that sees purchases; it must be checked against Apple guideline 1.3 and the Google Families policy before adding it. Needs the owner's approval (new package).
- B: **Own page** fed by store server notifications (Google RTDN, App Store Server Notifications). No third party, but needs a server (Firebase Blaze plan, paid) and code to verify receipts.

## «Active» and «offline» customers
- «Active subscriber / cancelled / expired» comes from the stores.
- «Who is online now» is **not** recommended: it needs usage tracking, which the app promises not to do. If the owner wants it later, it must be for the parent account only, declared in the privacy policy, never for the child.

## Sources to re-read before building
- https://developer.apple.com/app-store/review/guidelines/ (1.3, 3.1.1)
- https://support.google.com/googleplay/android-developer/answer/9893335 (Families)
- https://support.google.com/googleplay/android-developer/answer/6321495 (Play promotions)
- https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-subscription-offer-codes
- https://www.revenuecat.com/pricing
