import 'dart:io';

import '../online_gate.dart';

/// Is there probably a network path?
///
/// AUDIT B-22: this probe used to DNS-lookup `www.youtube.com` (repeatedly, via the connectivity
/// monitor's retry timer). The app has NO YouTube content and must never contact a YouTube host
/// (owner decision 2026-11-06, see lib/content_flags.dart; the parent privacy screen promises
/// parents exactly that), so the probe must not resolve one either.
///
/// While online features are not intended for this release ([kOnlineFeaturesIntended] is false)
/// the app is offline BY DESIGN: the probe answers "offline" without touching the network at
/// all — zero DNS traffic, zero external destinations. If a later release turns online features
/// on, the probe falls back to resolving a neutral host the app does not use for content
/// (example.com, the IANA documentation domain). Nothing is sent besides the name lookup, and
/// a successful lookup does not prove every service is reachable.
Future<bool> defaultNetProbe() async {
  if (!kOnlineFeaturesIntended) return false;
  try {
    final r = await InternetAddress.lookup('example.com').timeout(const Duration(seconds: 4));
    return r.isNotEmpty && r.first.rawAddress.isNotEmpty;
  } catch (_) {
    return false;
  }
}
