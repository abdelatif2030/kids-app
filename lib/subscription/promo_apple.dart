import 'package:in_app_purchase/in_app_purchase.dart';
// in_app_purchase_storekit is already in pubspec.lock as a dependency of in_app_purchase (nothing was added); the iOS-only
// redemption sheet is not re-exported by in_app_purchase.
// ignore: depend_on_referenced_packages
import 'package:in_app_purchase_storekit/in_app_purchase_storekit.dart';

import 'promo.dart';

/// Opens Apple's own "Redeem Code" sheet (Offer Codes made in App Store Connect). The only code route allowed on iOS.
/// False when it cannot be shown (not iOS, store unavailable). NOT verified on a real iPhone.
Future<bool> presentAppleRedeemSheet() async {
  if (!isIosPlatform) return false;
  try {
    final add = InAppPurchase.instance.getPlatformAddition<InAppPurchaseStoreKitPlatformAddition>();
    await add.presentCodeRedemptionSheet();
    return true;
  } catch (_) {
    return false;
  }
}
