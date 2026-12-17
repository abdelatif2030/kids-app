# Promo codes (free trial / free days)

Owner request 2026-12-17. Local-first, no server, no new package. Active only while `kSubscriptionEnabled` is on (or the fake-store test mode); it is OFF in Release 1, so nothing here is visible to anyone yet.

## Store rule (read first)
- **iOS:** Apple guideline 3.1.1 forbids unlocking subscription content with the app's own codes. The self-made field is **never built on iOS**. On iOS the "Have a code?" button opens **Apple's own Redeem Code sheet** (`presentCodeRedemptionSheet`, from `in_app_purchase_storekit`, already in `pubspec.lock` through `in_app_purchase`; nothing was added). Codes for iOS are **Offer Codes** you create in App Store Connect.
- **Google Play:** create promo codes / free-trial offers in Play Console; people redeem them in the Play Store, and the subscription arrives through normal purchase/restore.
- **Self-made codes (this tool)** work on Android installs, direct/sideloaded builds and the web demo. If you publish the Android app on Google Play, prefer Play's own codes for the public; keep self-made codes for early testers, family, direct distribution. Check Play's payments policy before using them for the public.

## Make codes
```
node tools/promo_codes.mjs generate --count 50 --kind free_days --days 30 --uses 1 --expires 2027-03-01 --label early-users
node tools/promo_codes.mjs revoke --label early-users        # --undo to re-enable
node tools/promo_codes.mjs list
```
- Codes: 12 random characters from an unambiguous alphabet (no I, L, O, 0, 1), shown as `ABCD-EFGH-JKMN`. Nothing is embedded in a code.
- The plain codes go **only** to `tools/promo_out/promo_batch_<label>.csv` (git-ignored; keep it private). `assets/promo/promo_hashes.json` gets only salted SHA-256 hashes and the batch rules (kind, days, maxUses, expires, label, revoked). Hash = `sha256(salt + ":" + CODE)` with the code upper-case and without dashes.
- **Ship the updated `promo_hashes.json` with an app build** for new codes (or a revoke) to work.

## What a code does
`free_days`: the subscription is on for N days from the moment of redeeming, without any store purchase (`Entitlement` source `promo`, with an `until` date; it is valid until then without store confirmation). A second, different code while one is running continues after it. A real store purchase always wins: a current purchase cannot be replaced by a code, and buying replaces a promo grant.

## Limits (honest)
- No server means **no global counting**: "uses" is **per device** (`promo_used_v1` in shared_preferences keeps only hashes). One code shared on social media can be used once on every phone. Control a batch with a short expiry, small batches, and `revoke` (needs an app update). A true one-code-one-person limit, or revoking without an update, needs a server (later online phase).
- Expiry: a code can be redeemed through its `--expires` day (UTC).
- No rate limit on wrong tries (codes have about 59 bits, so guessing is not practical).

## Owner steps
1. **App Store Connect:** My Apps > Rehlaty > Subscriptions > the subscription > Offers / Offer Codes > create (free trial, N days), download the one-time codes. Redeem them via the app's "Have a code?" (Apple sheet), the App Store, or a redemption URL.
2. **Play Console:** Monetize > Products > Subscriptions > the base plan > add an offer (free trial) and/or Promo codes; share the codes.
3. For Android / direct / web: run the generator above, commit only `assets/promo/promo_hashes.json`, build, hand out the CSV codes.

## Not verified
Apple's redeem sheet (no iPhone here), Play promo codes, real-device flow. The logic and the dialog are unit/widget tested; the hash agrees with a Node-generated vector.
