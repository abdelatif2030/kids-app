import 'dart:io';

/// The lessons host (R2). Never a third-party site. Matches LESSONS_BASE_URL's host.
const String _probeHost = 'pub-9f36e80d6d2349feb9be77f9ef1dc3ad.r2.dev';

/// Is there probably a network path? A DNS lookup of the host of the owner's lesson videos (the only host the app talks to). Nothing is sent
/// besides the name lookup. A successful lookup does not prove every service is reachable.
Future<bool> defaultNetProbe() async {
  try {
    final r = await InternetAddress.lookup(_probeHost).timeout(const Duration(seconds: 4));
    return r.isNotEmpty && r.first.rawAddress.isNotEmpty;
  } catch (_) {
    return false;
  }
}
