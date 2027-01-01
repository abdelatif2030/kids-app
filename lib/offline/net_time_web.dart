/// In a browser (the demo) there is no request-free way to read another host's clock: the computer's time is used.
Future<DateTime?> fetchNetTime() async => DateTime.now();
