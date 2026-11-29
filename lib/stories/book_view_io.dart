import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

/// Android and iOS have a built-in browser view; desktop builds show a note instead.
bool get bookViewSupported => !kIsWeb && (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

/// Shows the book page of the app and only that page: every other address (internet, links) is refused. The page asks the app
/// to close it with a `book-close` message on the `RehlatyRace` channel (its «library» buttons).
class BookView extends StatefulWidget {
  final String storyId;
  final VoidCallback onClose;

  /// The folder of the collection under assets/: `book_stories` (the religious stories) or `book_stories_90` (the new stories).
  final String collection;
  const BookView({super.key, required this.storyId, required this.onClose, this.collection = 'book_stories'});

  @override
  State<BookView> createState() => _BookViewState();
}

class _BookViewState extends State<BookView> with WidgetsBindingObserver {
  late final WebViewController _c;
  bool _opened = false;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _c = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF40240F))
      ..addJavaScriptChannel('RehlatyRace', onMessageReceived: (m) {
        if (m.message.contains('book-close')) widget.onClose();
      })
      ..setNavigationDelegate(
        NavigationDelegate(
          onNavigationRequest: (req) => _isLocal(req.url) ? NavigationDecision.navigate : NavigationDecision.prevent,
          onPageFinished: (_) {
            // the first load opens the book's own page; one more step opens the chosen story (the page reads ?story=)
            if (_opened) return;
            _opened = true;
            _c.runJavaScript('location.search = ${jsonEncode('?story=${widget.storyId}')};');
          },
        ),
      )
      ..loadFlutterAsset('assets/${widget.collection}/index.html');
  }

  static bool _isLocal(String url) => url.startsWith('file:') || url.startsWith('about:blank') || url.startsWith('data:');

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state != AppLifecycleState.resumed) _c.runJavaScript('try{ window.__book && window.__book.setPlaying(false); }catch(e){}');
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    Future<void>.delayed(const Duration(milliseconds: 200), () {
      try {
        _c.loadRequest(Uri.parse('about:blank'));
      } catch (_) {}
    });
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => WebViewWidget(controller: _c);
}
