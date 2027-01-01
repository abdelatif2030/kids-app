import 'dart:io';

/// The time according to the lessons host (the only host the app talks to), from the HTTP `Date` header of a HEAD
/// request. Nothing is sent but the request itself. Null when it cannot be reached: the device clock is not trusted,
/// because a child can set it forward.
Future<DateTime?> fetchNetTime() async {
  final client = HttpClient()..connectionTimeout = const Duration(seconds: 5);
  try {
    final req = await client.headUrl(Uri.https('pub-9f36e80d6d2349feb9be77f9ef1dc3ad.r2.dev', '/')).timeout(const Duration(seconds: 6));
    final res = await req.close().timeout(const Duration(seconds: 6));
    final date = res.headers.value(HttpHeaders.dateHeader);
    return date == null ? null : HttpDate.parse(date);
  } catch (_) {
    return null;
  } finally {
    client.close(force: true);
  }
}
